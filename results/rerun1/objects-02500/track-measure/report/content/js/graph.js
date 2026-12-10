/*
   Licensed to the Apache Software Foundation (ASF) under one or more
   contributor license agreements.  See the NOTICE file distributed with
   this work for additional information regarding copyright ownership.
   The ASF licenses this file to You under the Apache License, Version 2.0
   (the "License"); you may not use this file except in compliance with
   the License.  You may obtain a copy of the License at

       http://www.apache.org/licenses/LICENSE-2.0

   Unless required by applicable law or agreed to in writing, software
   distributed under the License is distributed on an "AS IS" BASIS,
   WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
   See the License for the specific language governing permissions and
   limitations under the License.
*/
$(document).ready(function() {

    $(".click-title").mouseenter( function(    e){
        e.preventDefault();
        this.style.cursor="pointer";
    });
    $(".click-title").mousedown( function(event){
        event.preventDefault();
    });

    // Ugly code while this script is shared among several pages
    try{
        refreshHitsPerSecond(true);
    } catch(e){}
    try{
        refreshResponseTimeOverTime(true);
    } catch(e){}
    try{
        refreshResponseTimePercentiles();
    } catch(e){}
});


var responseTimePercentilesInfos = {
        data: {"result": {"minY": 21.0, "minX": 0.0, "maxY": 1373.0, "series": [{"data": [[0.0, 21.0], [0.1, 42.0], [0.2, 52.0], [0.3, 57.0], [0.4, 64.0], [0.5, 69.0], [0.6, 79.0], [0.7, 87.0], [0.8, 99.0], [0.9, 106.0], [1.0, 114.0], [1.1, 122.0], [1.2, 128.0], [1.3, 132.0], [1.4, 137.0], [1.5, 141.0], [1.6, 145.0], [1.7, 150.0], [1.8, 154.0], [1.9, 159.0], [2.0, 166.0], [2.1, 170.0], [2.2, 176.0], [2.3, 181.0], [2.4, 185.0], [2.5, 190.0], [2.6, 199.0], [2.7, 210.0], [2.8, 228.0], [2.9, 243.0], [3.0, 253.0], [3.1, 259.0], [3.2, 264.0], [3.3, 272.0], [3.4, 274.0], [3.5, 277.0], [3.6, 279.0], [3.7, 283.0], [3.8, 287.0], [3.9, 291.0], [4.0, 294.0], [4.1, 296.0], [4.2, 298.0], [4.3, 300.0], [4.4, 302.0], [4.5, 306.0], [4.6, 307.0], [4.7, 308.0], [4.8, 309.0], [4.9, 311.0], [5.0, 312.0], [5.1, 314.0], [5.2, 315.0], [5.3, 317.0], [5.4, 319.0], [5.5, 320.0], [5.6, 321.0], [5.7, 322.0], [5.8, 323.0], [5.9, 325.0], [6.0, 326.0], [6.1, 326.0], [6.2, 327.0], [6.3, 327.0], [6.4, 328.0], [6.5, 329.0], [6.6, 329.0], [6.7, 330.0], [6.8, 331.0], [6.9, 332.0], [7.0, 332.0], [7.1, 333.0], [7.2, 334.0], [7.3, 334.0], [7.4, 335.0], [7.5, 335.0], [7.6, 336.0], [7.7, 337.0], [7.8, 337.0], [7.9, 338.0], [8.0, 339.0], [8.1, 339.0], [8.2, 340.0], [8.3, 340.0], [8.4, 340.0], [8.5, 341.0], [8.6, 342.0], [8.7, 342.0], [8.8, 342.0], [8.9, 342.0], [9.0, 343.0], [9.1, 343.0], [9.2, 344.0], [9.3, 344.0], [9.4, 344.0], [9.5, 345.0], [9.6, 345.0], [9.7, 345.0], [9.8, 346.0], [9.9, 346.0], [10.0, 346.0], [10.1, 346.0], [10.2, 347.0], [10.3, 347.0], [10.4, 347.0], [10.5, 348.0], [10.6, 348.0], [10.7, 348.0], [10.8, 349.0], [10.9, 349.0], [11.0, 350.0], [11.1, 350.0], [11.2, 350.0], [11.3, 351.0], [11.4, 351.0], [11.5, 351.0], [11.6, 352.0], [11.7, 352.0], [11.8, 352.0], [11.9, 352.0], [12.0, 353.0], [12.1, 353.0], [12.2, 353.0], [12.3, 353.0], [12.4, 354.0], [12.5, 354.0], [12.6, 354.0], [12.7, 355.0], [12.8, 355.0], [12.9, 355.0], [13.0, 356.0], [13.1, 356.0], [13.2, 356.0], [13.3, 356.0], [13.4, 357.0], [13.5, 357.0], [13.6, 357.0], [13.7, 357.0], [13.8, 358.0], [13.9, 358.0], [14.0, 358.0], [14.1, 358.0], [14.2, 358.0], [14.3, 359.0], [14.4, 359.0], [14.5, 359.0], [14.6, 359.0], [14.7, 359.0], [14.8, 360.0], [14.9, 360.0], [15.0, 360.0], [15.1, 360.0], [15.2, 360.0], [15.3, 361.0], [15.4, 361.0], [15.5, 361.0], [15.6, 361.0], [15.7, 362.0], [15.8, 362.0], [15.9, 362.0], [16.0, 363.0], [16.1, 363.0], [16.2, 363.0], [16.3, 363.0], [16.4, 364.0], [16.5, 364.0], [16.6, 364.0], [16.7, 364.0], [16.8, 365.0], [16.9, 365.0], [17.0, 365.0], [17.1, 365.0], [17.2, 365.0], [17.3, 366.0], [17.4, 366.0], [17.5, 366.0], [17.6, 366.0], [17.7, 366.0], [17.8, 367.0], [17.9, 367.0], [18.0, 367.0], [18.1, 367.0], [18.2, 368.0], [18.3, 368.0], [18.4, 368.0], [18.5, 368.0], [18.6, 369.0], [18.7, 369.0], [18.8, 369.0], [18.9, 369.0], [19.0, 369.0], [19.1, 370.0], [19.2, 370.0], [19.3, 370.0], [19.4, 370.0], [19.5, 371.0], [19.6, 371.0], [19.7, 371.0], [19.8, 371.0], [19.9, 372.0], [20.0, 372.0], [20.1, 372.0], [20.2, 372.0], [20.3, 373.0], [20.4, 373.0], [20.5, 373.0], [20.6, 373.0], [20.7, 373.0], [20.8, 374.0], [20.9, 374.0], [21.0, 374.0], [21.1, 374.0], [21.2, 374.0], [21.3, 374.0], [21.4, 374.0], [21.5, 375.0], [21.6, 375.0], [21.7, 375.0], [21.8, 375.0], [21.9, 375.0], [22.0, 376.0], [22.1, 376.0], [22.2, 376.0], [22.3, 376.0], [22.4, 376.0], [22.5, 377.0], [22.6, 377.0], [22.7, 377.0], [22.8, 377.0], [22.9, 378.0], [23.0, 378.0], [23.1, 378.0], [23.2, 378.0], [23.3, 378.0], [23.4, 378.0], [23.5, 378.0], [23.6, 379.0], [23.7, 379.0], [23.8, 379.0], [23.9, 379.0], [24.0, 379.0], [24.1, 379.0], [24.2, 379.0], [24.3, 380.0], [24.4, 380.0], [24.5, 380.0], [24.6, 380.0], [24.7, 380.0], [24.8, 380.0], [24.9, 381.0], [25.0, 381.0], [25.1, 381.0], [25.2, 381.0], [25.3, 381.0], [25.4, 381.0], [25.5, 382.0], [25.6, 382.0], [25.7, 382.0], [25.8, 382.0], [25.9, 382.0], [26.0, 383.0], [26.1, 383.0], [26.2, 383.0], [26.3, 383.0], [26.4, 383.0], [26.5, 384.0], [26.6, 384.0], [26.7, 384.0], [26.8, 384.0], [26.9, 384.0], [27.0, 385.0], [27.1, 385.0], [27.2, 385.0], [27.3, 385.0], [27.4, 385.0], [27.5, 386.0], [27.6, 386.0], [27.7, 386.0], [27.8, 386.0], [27.9, 386.0], [28.0, 387.0], [28.1, 387.0], [28.2, 387.0], [28.3, 387.0], [28.4, 388.0], [28.5, 388.0], [28.6, 388.0], [28.7, 388.0], [28.8, 389.0], [28.9, 389.0], [29.0, 389.0], [29.1, 389.0], [29.2, 389.0], [29.3, 390.0], [29.4, 390.0], [29.5, 390.0], [29.6, 390.0], [29.7, 390.0], [29.8, 391.0], [29.9, 391.0], [30.0, 391.0], [30.1, 391.0], [30.2, 391.0], [30.3, 391.0], [30.4, 392.0], [30.5, 392.0], [30.6, 392.0], [30.7, 392.0], [30.8, 392.0], [30.9, 392.0], [31.0, 393.0], [31.1, 393.0], [31.2, 393.0], [31.3, 393.0], [31.4, 393.0], [31.5, 393.0], [31.6, 394.0], [31.7, 394.0], [31.8, 394.0], [31.9, 394.0], [32.0, 394.0], [32.1, 395.0], [32.2, 395.0], [32.3, 395.0], [32.4, 395.0], [32.5, 395.0], [32.6, 396.0], [32.7, 396.0], [32.8, 396.0], [32.9, 396.0], [33.0, 396.0], [33.1, 397.0], [33.2, 397.0], [33.3, 397.0], [33.4, 397.0], [33.5, 398.0], [33.6, 398.0], [33.7, 398.0], [33.8, 398.0], [33.9, 398.0], [34.0, 399.0], [34.1, 399.0], [34.2, 399.0], [34.3, 399.0], [34.4, 400.0], [34.5, 400.0], [34.6, 400.0], [34.7, 400.0], [34.8, 400.0], [34.9, 401.0], [35.0, 401.0], [35.1, 401.0], [35.2, 401.0], [35.3, 401.0], [35.4, 401.0], [35.5, 402.0], [35.6, 402.0], [35.7, 402.0], [35.8, 402.0], [35.9, 403.0], [36.0, 403.0], [36.1, 403.0], [36.2, 403.0], [36.3, 403.0], [36.4, 403.0], [36.5, 404.0], [36.6, 404.0], [36.7, 404.0], [36.8, 404.0], [36.9, 405.0], [37.0, 405.0], [37.1, 405.0], [37.2, 405.0], [37.3, 406.0], [37.4, 406.0], [37.5, 406.0], [37.6, 406.0], [37.7, 406.0], [37.8, 407.0], [37.9, 407.0], [38.0, 407.0], [38.1, 407.0], [38.2, 407.0], [38.3, 408.0], [38.4, 408.0], [38.5, 408.0], [38.6, 408.0], [38.7, 409.0], [38.8, 409.0], [38.9, 409.0], [39.0, 409.0], [39.1, 410.0], [39.2, 410.0], [39.3, 410.0], [39.4, 410.0], [39.5, 411.0], [39.6, 411.0], [39.7, 411.0], [39.8, 411.0], [39.9, 412.0], [40.0, 412.0], [40.1, 412.0], [40.2, 412.0], [40.3, 413.0], [40.4, 413.0], [40.5, 413.0], [40.6, 413.0], [40.7, 413.0], [40.8, 414.0], [40.9, 414.0], [41.0, 414.0], [41.1, 414.0], [41.2, 415.0], [41.3, 415.0], [41.4, 415.0], [41.5, 416.0], [41.6, 416.0], [41.7, 416.0], [41.8, 416.0], [41.9, 416.0], [42.0, 417.0], [42.1, 417.0], [42.2, 417.0], [42.3, 418.0], [42.4, 418.0], [42.5, 418.0], [42.6, 418.0], [42.7, 419.0], [42.8, 419.0], [42.9, 419.0], [43.0, 420.0], [43.1, 420.0], [43.2, 421.0], [43.3, 421.0], [43.4, 421.0], [43.5, 422.0], [43.6, 422.0], [43.7, 422.0], [43.8, 423.0], [43.9, 423.0], [44.0, 423.0], [44.1, 424.0], [44.2, 424.0], [44.3, 425.0], [44.4, 425.0], [44.5, 425.0], [44.6, 426.0], [44.7, 426.0], [44.8, 427.0], [44.9, 427.0], [45.0, 427.0], [45.1, 428.0], [45.2, 428.0], [45.3, 428.0], [45.4, 429.0], [45.5, 429.0], [45.6, 430.0], [45.7, 430.0], [45.8, 430.0], [45.9, 430.0], [46.0, 430.0], [46.1, 431.0], [46.2, 431.0], [46.3, 432.0], [46.4, 432.0], [46.5, 433.0], [46.6, 433.0], [46.7, 434.0], [46.8, 434.0], [46.9, 435.0], [47.0, 435.0], [47.1, 435.0], [47.2, 436.0], [47.3, 436.0], [47.4, 437.0], [47.5, 438.0], [47.6, 438.0], [47.7, 438.0], [47.8, 439.0], [47.9, 439.0], [48.0, 439.0], [48.1, 440.0], [48.2, 440.0], [48.3, 440.0], [48.4, 441.0], [48.5, 441.0], [48.6, 442.0], [48.7, 442.0], [48.8, 443.0], [48.9, 443.0], [49.0, 444.0], [49.1, 444.0], [49.2, 444.0], [49.3, 445.0], [49.4, 445.0], [49.5, 445.0], [49.6, 446.0], [49.7, 446.0], [49.8, 447.0], [49.9, 447.0], [50.0, 448.0], [50.1, 448.0], [50.2, 449.0], [50.3, 449.0], [50.4, 449.0], [50.5, 450.0], [50.6, 450.0], [50.7, 451.0], [50.8, 451.0], [50.9, 451.0], [51.0, 452.0], [51.1, 452.0], [51.2, 453.0], [51.3, 454.0], [51.4, 454.0], [51.5, 455.0], [51.6, 455.0], [51.7, 456.0], [51.8, 456.0], [51.9, 456.0], [52.0, 457.0], [52.1, 457.0], [52.2, 457.0], [52.3, 458.0], [52.4, 458.0], [52.5, 458.0], [52.6, 459.0], [52.7, 459.0], [52.8, 459.0], [52.9, 460.0], [53.0, 460.0], [53.1, 461.0], [53.2, 461.0], [53.3, 461.0], [53.4, 462.0], [53.5, 462.0], [53.6, 462.0], [53.7, 463.0], [53.8, 464.0], [53.9, 464.0], [54.0, 464.0], [54.1, 465.0], [54.2, 465.0], [54.3, 466.0], [54.4, 466.0], [54.5, 467.0], [54.6, 467.0], [54.7, 467.0], [54.8, 468.0], [54.9, 468.0], [55.0, 468.0], [55.1, 469.0], [55.2, 469.0], [55.3, 470.0], [55.4, 470.0], [55.5, 471.0], [55.6, 471.0], [55.7, 472.0], [55.8, 472.0], [55.9, 473.0], [56.0, 473.0], [56.1, 473.0], [56.2, 474.0], [56.3, 474.0], [56.4, 474.0], [56.5, 475.0], [56.6, 475.0], [56.7, 475.0], [56.8, 476.0], [56.9, 476.0], [57.0, 476.0], [57.1, 476.0], [57.2, 477.0], [57.3, 477.0], [57.4, 478.0], [57.5, 478.0], [57.6, 478.0], [57.7, 478.0], [57.8, 479.0], [57.9, 479.0], [58.0, 480.0], [58.1, 480.0], [58.2, 480.0], [58.3, 481.0], [58.4, 481.0], [58.5, 481.0], [58.6, 482.0], [58.7, 482.0], [58.8, 483.0], [58.9, 483.0], [59.0, 484.0], [59.1, 484.0], [59.2, 485.0], [59.3, 485.0], [59.4, 485.0], [59.5, 486.0], [59.6, 486.0], [59.7, 486.0], [59.8, 487.0], [59.9, 487.0], [60.0, 488.0], [60.1, 488.0], [60.2, 488.0], [60.3, 488.0], [60.4, 489.0], [60.5, 489.0], [60.6, 490.0], [60.7, 490.0], [60.8, 491.0], [60.9, 491.0], [61.0, 491.0], [61.1, 492.0], [61.2, 492.0], [61.3, 492.0], [61.4, 493.0], [61.5, 493.0], [61.6, 493.0], [61.7, 494.0], [61.8, 494.0], [61.9, 494.0], [62.0, 495.0], [62.1, 495.0], [62.2, 495.0], [62.3, 496.0], [62.4, 496.0], [62.5, 496.0], [62.6, 497.0], [62.7, 497.0], [62.8, 497.0], [62.9, 497.0], [63.0, 498.0], [63.1, 498.0], [63.2, 498.0], [63.3, 499.0], [63.4, 499.0], [63.5, 499.0], [63.6, 500.0], [63.7, 500.0], [63.8, 501.0], [63.9, 501.0], [64.0, 502.0], [64.1, 502.0], [64.2, 503.0], [64.3, 503.0], [64.4, 504.0], [64.5, 504.0], [64.6, 504.0], [64.7, 505.0], [64.8, 505.0], [64.9, 506.0], [65.0, 506.0], [65.1, 507.0], [65.2, 507.0], [65.3, 508.0], [65.4, 508.0], [65.5, 508.0], [65.6, 509.0], [65.7, 509.0], [65.8, 509.0], [65.9, 510.0], [66.0, 510.0], [66.1, 510.0], [66.2, 511.0], [66.3, 511.0], [66.4, 512.0], [66.5, 512.0], [66.6, 513.0], [66.7, 513.0], [66.8, 513.0], [66.9, 514.0], [67.0, 514.0], [67.1, 515.0], [67.2, 515.0], [67.3, 515.0], [67.4, 516.0], [67.5, 516.0], [67.6, 517.0], [67.7, 517.0], [67.8, 517.0], [67.9, 518.0], [68.0, 518.0], [68.1, 519.0], [68.2, 519.0], [68.3, 519.0], [68.4, 520.0], [68.5, 520.0], [68.6, 520.0], [68.7, 521.0], [68.8, 521.0], [68.9, 521.0], [69.0, 521.0], [69.1, 522.0], [69.2, 522.0], [69.3, 522.0], [69.4, 523.0], [69.5, 523.0], [69.6, 523.0], [69.7, 524.0], [69.8, 524.0], [69.9, 524.0], [70.0, 524.0], [70.1, 525.0], [70.2, 525.0], [70.3, 525.0], [70.4, 526.0], [70.5, 526.0], [70.6, 526.0], [70.7, 527.0], [70.8, 527.0], [70.9, 528.0], [71.0, 528.0], [71.1, 528.0], [71.2, 529.0], [71.3, 529.0], [71.4, 529.0], [71.5, 529.0], [71.6, 529.0], [71.7, 530.0], [71.8, 530.0], [71.9, 531.0], [72.0, 531.0], [72.1, 531.0], [72.2, 532.0], [72.3, 532.0], [72.4, 532.0], [72.5, 533.0], [72.6, 533.0], [72.7, 534.0], [72.8, 534.0], [72.9, 534.0], [73.0, 535.0], [73.1, 535.0], [73.2, 536.0], [73.3, 536.0], [73.4, 537.0], [73.5, 537.0], [73.6, 538.0], [73.7, 538.0], [73.8, 538.0], [73.9, 539.0], [74.0, 539.0], [74.1, 539.0], [74.2, 540.0], [74.3, 540.0], [74.4, 540.0], [74.5, 541.0], [74.6, 541.0], [74.7, 542.0], [74.8, 542.0], [74.9, 543.0], [75.0, 543.0], [75.1, 544.0], [75.2, 544.0], [75.3, 545.0], [75.4, 545.0], [75.5, 545.0], [75.6, 546.0], [75.7, 546.0], [75.8, 547.0], [75.9, 547.0], [76.0, 548.0], [76.1, 548.0], [76.2, 549.0], [76.3, 549.0], [76.4, 549.0], [76.5, 550.0], [76.6, 551.0], [76.7, 551.0], [76.8, 552.0], [76.9, 552.0], [77.0, 553.0], [77.1, 553.0], [77.2, 554.0], [77.3, 554.0], [77.4, 555.0], [77.5, 555.0], [77.6, 555.0], [77.7, 556.0], [77.8, 556.0], [77.9, 557.0], [78.0, 557.0], [78.1, 558.0], [78.2, 558.0], [78.3, 558.0], [78.4, 559.0], [78.5, 559.0], [78.6, 560.0], [78.7, 560.0], [78.8, 560.0], [78.9, 561.0], [79.0, 561.0], [79.1, 562.0], [79.2, 562.0], [79.3, 562.0], [79.4, 563.0], [79.5, 563.0], [79.6, 564.0], [79.7, 565.0], [79.8, 565.0], [79.9, 566.0], [80.0, 567.0], [80.1, 568.0], [80.2, 568.0], [80.3, 569.0], [80.4, 570.0], [80.5, 570.0], [80.6, 571.0], [80.7, 571.0], [80.8, 572.0], [80.9, 572.0], [81.0, 573.0], [81.1, 573.0], [81.2, 574.0], [81.3, 575.0], [81.4, 575.0], [81.5, 576.0], [81.6, 577.0], [81.7, 577.0], [81.8, 578.0], [81.9, 579.0], [82.0, 580.0], [82.1, 580.0], [82.2, 581.0], [82.3, 582.0], [82.4, 583.0], [82.5, 584.0], [82.6, 585.0], [82.7, 586.0], [82.8, 587.0], [82.9, 588.0], [83.0, 589.0], [83.1, 590.0], [83.2, 591.0], [83.3, 592.0], [83.4, 593.0], [83.5, 594.0], [83.6, 595.0], [83.7, 596.0], [83.8, 597.0], [83.9, 598.0], [84.0, 599.0], [84.1, 600.0], [84.2, 601.0], [84.3, 602.0], [84.4, 603.0], [84.5, 604.0], [84.6, 605.0], [84.7, 606.0], [84.8, 607.0], [84.9, 608.0], [85.0, 610.0], [85.1, 611.0], [85.2, 612.0], [85.3, 614.0], [85.4, 615.0], [85.5, 615.0], [85.6, 616.0], [85.7, 618.0], [85.8, 619.0], [85.9, 620.0], [86.0, 621.0], [86.1, 622.0], [86.2, 623.0], [86.3, 625.0], [86.4, 626.0], [86.5, 628.0], [86.6, 630.0], [86.7, 631.0], [86.8, 633.0], [86.9, 635.0], [87.0, 636.0], [87.1, 637.0], [87.2, 639.0], [87.3, 641.0], [87.4, 643.0], [87.5, 644.0], [87.6, 646.0], [87.7, 647.0], [87.8, 649.0], [87.9, 650.0], [88.0, 653.0], [88.1, 655.0], [88.2, 656.0], [88.3, 659.0], [88.4, 662.0], [88.5, 664.0], [88.6, 665.0], [88.7, 668.0], [88.8, 671.0], [88.9, 673.0], [89.0, 675.0], [89.1, 677.0], [89.2, 678.0], [89.3, 680.0], [89.4, 682.0], [89.5, 684.0], [89.6, 687.0], [89.7, 690.0], [89.8, 692.0], [89.9, 694.0], [90.0, 695.0], [90.1, 697.0], [90.2, 699.0], [90.3, 701.0], [90.4, 703.0], [90.5, 703.0], [90.6, 705.0], [90.7, 706.0], [90.8, 708.0], [90.9, 711.0], [91.0, 714.0], [91.1, 716.0], [91.2, 718.0], [91.3, 720.0], [91.4, 721.0], [91.5, 725.0], [91.6, 727.0], [91.7, 730.0], [91.8, 733.0], [91.9, 736.0], [92.0, 739.0], [92.1, 742.0], [92.2, 744.0], [92.3, 746.0], [92.4, 749.0], [92.5, 751.0], [92.6, 753.0], [92.7, 755.0], [92.8, 757.0], [92.9, 759.0], [93.0, 762.0], [93.1, 763.0], [93.2, 765.0], [93.3, 767.0], [93.4, 768.0], [93.5, 771.0], [93.6, 772.0], [93.7, 775.0], [93.8, 778.0], [93.9, 779.0], [94.0, 783.0], [94.1, 785.0], [94.2, 787.0], [94.3, 791.0], [94.4, 792.0], [94.5, 795.0], [94.6, 797.0], [94.7, 799.0], [94.8, 801.0], [94.9, 803.0], [95.0, 805.0], [95.1, 807.0], [95.2, 810.0], [95.3, 811.0], [95.4, 814.0], [95.5, 816.0], [95.6, 818.0], [95.7, 820.0], [95.8, 821.0], [95.9, 823.0], [96.0, 825.0], [96.1, 827.0], [96.2, 828.0], [96.3, 830.0], [96.4, 832.0], [96.5, 833.0], [96.6, 835.0], [96.7, 837.0], [96.8, 839.0], [96.9, 840.0], [97.0, 841.0], [97.1, 843.0], [97.2, 844.0], [97.3, 846.0], [97.4, 847.0], [97.5, 848.0], [97.6, 849.0], [97.7, 851.0], [97.8, 854.0], [97.9, 855.0], [98.0, 859.0], [98.1, 864.0], [98.2, 871.0], [98.3, 876.0], [98.4, 880.0], [98.5, 883.0], [98.6, 888.0], [98.7, 892.0], [98.8, 896.0], [98.9, 901.0], [99.0, 907.0], [99.1, 914.0], [99.2, 926.0], [99.3, 931.0], [99.4, 938.0], [99.5, 964.0], [99.6, 985.0], [99.7, 1011.0], [99.8, 1032.0], [99.9, 1117.0], [100.0, 1373.0]], "isOverall": false, "label": "track", "isController": false}], "supportsControllersDiscrimination": true, "maxX": 100.0, "title": "Response Time Percentiles"}},
        getOptions: function() {
            return {
                series: {
                    points: { show: false }
                },
                legend: {
                    noColumns: 2,
                    show: true,
                    container: '#legendResponseTimePercentiles'
                },
                xaxis: {
                    tickDecimals: 1,
                    axisLabel: "Percentiles",
                    axisLabelUseCanvas: true,
                    axisLabelFontSizePixels: 12,
                    axisLabelFontFamily: 'Verdana, Arial',
                    axisLabelPadding: 20,
                },
                yaxis: {
                    axisLabel: "Percentile value in ms",
                    axisLabelUseCanvas: true,
                    axisLabelFontSizePixels: 12,
                    axisLabelFontFamily: 'Verdana, Arial',
                    axisLabelPadding: 20
                },
                grid: {
                    hoverable: true // IMPORTANT! this is needed for tooltip to
                                    // work
                },
                tooltip: true,
                tooltipOpts: {
                    content: "%s : %x.2 percentile was %y ms"
                },
                selection: { mode: "xy" },
            };
        },
        createGraph: function() {
            var data = this.data;
            var dataset = prepareData(data.result.series, $("#choicesResponseTimePercentiles"));
            var options = this.getOptions();
            prepareOptions(options, data);
            $.plot($("#flotResponseTimesPercentiles"), dataset, options);
            // setup overview
            $.plot($("#overviewResponseTimesPercentiles"), dataset, prepareOverviewOptions(options));
        }
};

/**
 * @param elementId Id of element where we display message
 */
function setEmptyGraph(elementId) {
    $(function() {
        $(elementId).text("No graph series with filter="+seriesFilter);
    });
}

// Response times percentiles
function refreshResponseTimePercentiles() {
    var infos = responseTimePercentilesInfos;
    prepareSeries(infos.data);
    if(infos.data.result.series.length == 0) {
        setEmptyGraph("#bodyResponseTimePercentiles");
        return;
    }
    if (isGraph($("#flotResponseTimesPercentiles"))){
        infos.createGraph();
    } else {
        var choiceContainer = $("#choicesResponseTimePercentiles");
        createLegend(choiceContainer, infos);
        infos.createGraph();
        setGraphZoomable("#flotResponseTimesPercentiles", "#overviewResponseTimesPercentiles");
        $('#bodyResponseTimePercentiles .legendColorBox > div').each(function(i){
            $(this).clone().prependTo(choiceContainer.find("li").eq(i));
        });
    }
}

var responseTimeDistributionInfos = {
        data: {"result": {"minY": 2.0, "minX": 0.0, "maxY": 3619.0, "series": [{"data": [[0.0, 98.0], [600.0, 742.0], [700.0, 542.0], [200.0, 203.0], [800.0, 500.0], [900.0, 94.0], [1000.0, 26.0], [1100.0, 14.0], [300.0, 3619.0], [1300.0, 2.0], [100.0, 215.0], [400.0, 3505.0], [500.0, 2465.0]], "isOverall": false, "label": "track", "isController": false}], "supportsControllersDiscrimination": true, "granularity": 100, "maxX": 1300.0, "title": "Response Time Distribution"}},
        getOptions: function() {
            var granularity = this.data.result.granularity;
            return {
                legend: {
                    noColumns: 2,
                    show: true,
                    container: '#legendResponseTimeDistribution'
                },
                xaxis:{
                    axisLabel: "Response times in ms",
                    axisLabelUseCanvas: true,
                    axisLabelFontSizePixels: 12,
                    axisLabelFontFamily: 'Verdana, Arial',
                    axisLabelPadding: 20,
                },
                yaxis: {
                    axisLabel: "Number of responses",
                    axisLabelUseCanvas: true,
                    axisLabelFontSizePixels: 12,
                    axisLabelFontFamily: 'Verdana, Arial',
                    axisLabelPadding: 20,
                },
                bars : {
                    show: true,
                    barWidth: this.data.result.granularity
                },
                grid: {
                    hoverable: true // IMPORTANT! this is needed for tooltip to
                                    // work
                },
                tooltip: true,
                tooltipOpts: {
                    content: function(label, xval, yval, flotItem){
                        return yval + " responses for " + label + " were between " + xval + " and " + (xval + granularity) + " ms";
                    }
                }
            };
        },
        createGraph: function() {
            var data = this.data;
            var options = this.getOptions();
            prepareOptions(options, data);
            $.plot($("#flotResponseTimeDistribution"), prepareData(data.result.series, $("#choicesResponseTimeDistribution")), options);
        }

};

// Response time distribution
function refreshResponseTimeDistribution() {
    var infos = responseTimeDistributionInfos;
    prepareSeries(infos.data);
    if(infos.data.result.series.length == 0) {
        setEmptyGraph("#bodyResponseTimeDistribution");
        return;
    }
    if (isGraph($("#flotResponseTimeDistribution"))){
        infos.createGraph();
    }else{
        var choiceContainer = $("#choicesResponseTimeDistribution");
        createLegend(choiceContainer, infos);
        infos.createGraph();
        $('#footerResponseTimeDistribution .legendColorBox > div').each(function(i){
            $(this).clone().prependTo(choiceContainer.find("li").eq(i));
        });
    }
};


var syntheticResponseTimeDistributionInfos = {
        data: {"result": {"minY": 4358.0, "minX": 0.0, "ticks": [[0, "Requests having \nresponse time <= 500ms"], [1, "Requests having \nresponse time > 500ms and <= 1,500ms"], [2, "Requests having \nresponse time > 1,500ms"], [3, "Requests in error"]], "maxY": 7667.0, "series": [{"data": [[0.0, 7667.0]], "color": "#9ACD32", "isOverall": false, "label": "Requests having \nresponse time <= 500ms", "isController": false}, {"data": [[1.0, 4358.0]], "color": "yellow", "isOverall": false, "label": "Requests having \nresponse time > 500ms and <= 1,500ms", "isController": false}, {"data": [], "color": "orange", "isOverall": false, "label": "Requests having \nresponse time > 1,500ms", "isController": false}, {"data": [], "color": "#FF6347", "isOverall": false, "label": "Requests in error", "isController": false}], "supportsControllersDiscrimination": false, "maxX": 1.0, "title": "Synthetic Response Times Distribution"}},
        getOptions: function() {
            return {
                legend: {
                    noColumns: 2,
                    show: true,
                    container: '#legendSyntheticResponseTimeDistribution'
                },
                xaxis:{
                    axisLabel: "Response times ranges",
                    axisLabelUseCanvas: true,
                    axisLabelFontSizePixels: 12,
                    axisLabelFontFamily: 'Verdana, Arial',
                    axisLabelPadding: 20,
                    tickLength:0,
                    min:-0.5,
                    max:3.5
                },
                yaxis: {
                    axisLabel: "Number of responses",
                    axisLabelUseCanvas: true,
                    axisLabelFontSizePixels: 12,
                    axisLabelFontFamily: 'Verdana, Arial',
                    axisLabelPadding: 20,
                },
                bars : {
                    show: true,
                    align: "center",
                    barWidth: 0.25,
                    fill:.75
                },
                grid: {
                    hoverable: true // IMPORTANT! this is needed for tooltip to
                                    // work
                },
                tooltip: true,
                tooltipOpts: {
                    content: function(label, xval, yval, flotItem){
                        return yval + " " + label;
                    }
                }
            };
        },
        createGraph: function() {
            var data = this.data;
            var options = this.getOptions();
            prepareOptions(options, data);
            options.xaxis.ticks = data.result.ticks;
            $.plot($("#flotSyntheticResponseTimeDistribution"), prepareData(data.result.series, $("#choicesSyntheticResponseTimeDistribution")), options);
        }

};

// Response time distribution
function refreshSyntheticResponseTimeDistribution() {
    var infos = syntheticResponseTimeDistributionInfos;
    prepareSeries(infos.data, true);
    if (isGraph($("#flotSyntheticResponseTimeDistribution"))){
        infos.createGraph();
    }else{
        var choiceContainer = $("#choicesSyntheticResponseTimeDistribution");
        createLegend(choiceContainer, infos);
        infos.createGraph();
        $('#footerSyntheticResponseTimeDistribution .legendColorBox > div').each(function(i){
            $(this).clone().prependTo(choiceContainer.find("li").eq(i));
        });
    }
};

var activeThreadsOverTimeInfos = {
        data: {"result": {"minY": 46.861276903599126, "minX": 1.79685144E12, "maxY": 50.0, "series": [{"data": [[1.79685156E12, 47.84330985915495], [1.79685144E12, 46.861276903599126], [1.7968515E12, 50.0]], "isOverall": false, "label": "load", "isController": false}], "supportsControllersDiscrimination": false, "granularity": 60000, "maxX": 1.79685156E12, "title": "Active Threads Over Time"}},
        getOptions: function() {
            return {
                series: {
                    stack: true,
                    lines: {
                        show: true,
                        fill: true
                    },
                    points: {
                        show: true
                    }
                },
                xaxis: {
                    mode: "time",
                    timeformat: getTimeFormat(this.data.result.granularity),
                    axisLabel: getElapsedTimeLabel(this.data.result.granularity),
                    axisLabelUseCanvas: true,
                    axisLabelFontSizePixels: 12,
                    axisLabelFontFamily: 'Verdana, Arial',
                    axisLabelPadding: 20,
                },
                yaxis: {
                    axisLabel: "Number of active threads",
                    axisLabelUseCanvas: true,
                    axisLabelFontSizePixels: 12,
                    axisLabelFontFamily: 'Verdana, Arial',
                    axisLabelPadding: 20
                },
                legend: {
                    noColumns: 6,
                    show: true,
                    container: '#legendActiveThreadsOverTime'
                },
                grid: {
                    hoverable: true // IMPORTANT! this is needed for tooltip to
                                    // work
                },
                selection: {
                    mode: 'xy'
                },
                tooltip: true,
                tooltipOpts: {
                    content: "%s : At %x there were %y active threads"
                }
            };
        },
        createGraph: function() {
            var data = this.data;
            var dataset = prepareData(data.result.series, $("#choicesActiveThreadsOverTime"));
            var options = this.getOptions();
            prepareOptions(options, data);
            $.plot($("#flotActiveThreadsOverTime"), dataset, options);
            // setup overview
            $.plot($("#overviewActiveThreadsOverTime"), dataset, prepareOverviewOptions(options));
        }
};

// Active Threads Over Time
function refreshActiveThreadsOverTime(fixTimestamps) {
    var infos = activeThreadsOverTimeInfos;
    prepareSeries(infos.data);
    if(fixTimestamps) {
        fixTimeStamps(infos.data.result.series, 7200000);
    }
    if(isGraph($("#flotActiveThreadsOverTime"))) {
        infos.createGraph();
    }else{
        var choiceContainer = $("#choicesActiveThreadsOverTime");
        createLegend(choiceContainer, infos);
        infos.createGraph();
        setGraphZoomable("#flotActiveThreadsOverTime", "#overviewActiveThreadsOverTime");
        $('#footerActiveThreadsOverTime .legendColorBox > div').each(function(i){
            $(this).clone().prependTo(choiceContainer.find("li").eq(i));
        });
    }
};

var timeVsThreadsInfos = {
        data: {"result": {"minY": 67.96153846153845, "minX": 1.0, "maxY": 564.0909090909091, "series": [{"data": [[2.0, 387.0], [3.0, 391.0], [4.0, 390.0], [5.0, 364.0], [6.0, 358.0], [7.0, 402.3333333333333], [8.0, 168.90476190476193], [9.0, 67.96153846153845], [10.0, 99.82608695652175], [11.0, 105.22222222222223], [12.0, 226.74999999999997], [13.0, 147.66666666666666], [14.0, 99.43333333333335], [15.0, 167.78571428571428], [16.0, 250.63636363636363], [17.0, 346.75000000000006], [18.0, 278.0625], [19.0, 236.39999999999998], [20.0, 188.3], [21.0, 217.03846153846155], [22.0, 210.66666666666669], [23.0, 167.45161290322577], [24.0, 160.8571428571429], [25.0, 201.59090909090907], [26.0, 287.6190476190476], [27.0, 176.90625], [28.0, 219.72727272727275], [29.0, 384.45454545454544], [30.0, 510.36363636363643], [31.0, 544.5454545454546], [32.0, 564.0909090909091], [33.0, 496.4545454545456], [34.0, 293.81481481481484], [35.0, 303.2272727272727], [36.0, 304.24], [37.0, 280.6666666666667], [38.0, 319.1666666666667], [39.0, 398.38888888888886], [40.0, 369.8965517241379], [41.0, 300.17241379310354], [42.0, 303.8399999999999], [43.0, 333.74074074074076], [44.0, 341.52173913043475], [45.0, 405.4285714285714], [46.0, 485.89473684210526], [47.0, 481.44444444444446], [48.0, 389.72727272727275], [49.0, 470.94444444444446], [50.0, 493.86301246972124], [1.0, 383.0]], "isOverall": false, "label": "track", "isController": false}, {"data": [[48.45496881496862, 478.22170478170307]], "isOverall": false, "label": "track-Aggregated", "isController": false}], "supportsControllersDiscrimination": true, "maxX": 50.0, "title": "Time VS Threads"}},
        getOptions: function() {
            return {
                series: {
                    lines: {
                        show: true
                    },
                    points: {
                        show: true
                    }
                },
                xaxis: {
                    axisLabel: "Number of active threads",
                    axisLabelUseCanvas: true,
                    axisLabelFontSizePixels: 12,
                    axisLabelFontFamily: 'Verdana, Arial',
                    axisLabelPadding: 20,
                },
                yaxis: {
                    axisLabel: "Average response times in ms",
                    axisLabelUseCanvas: true,
                    axisLabelFontSizePixels: 12,
                    axisLabelFontFamily: 'Verdana, Arial',
                    axisLabelPadding: 20
                },
                legend: { noColumns: 2,show: true, container: '#legendTimeVsThreads' },
                selection: {
                    mode: 'xy'
                },
                grid: {
                    hoverable: true // IMPORTANT! this is needed for tooltip to work
                },
                tooltip: true,
                tooltipOpts: {
                    content: "%s: At %x.2 active threads, Average response time was %y.2 ms"
                }
            };
        },
        createGraph: function() {
            var data = this.data;
            var dataset = prepareData(data.result.series, $("#choicesTimeVsThreads"));
            var options = this.getOptions();
            prepareOptions(options, data);
            $.plot($("#flotTimesVsThreads"), dataset, options);
            // setup overview
            $.plot($("#overviewTimesVsThreads"), dataset, prepareOverviewOptions(options));
        }
};

// Time vs threads
function refreshTimeVsThreads(){
    var infos = timeVsThreadsInfos;
    prepareSeries(infos.data);
    if(infos.data.result.series.length == 0) {
        setEmptyGraph("#bodyTimeVsThreads");
        return;
    }
    if(isGraph($("#flotTimesVsThreads"))){
        infos.createGraph();
    }else{
        var choiceContainer = $("#choicesTimeVsThreads");
        createLegend(choiceContainer, infos);
        infos.createGraph();
        setGraphZoomable("#flotTimesVsThreads", "#overviewTimesVsThreads");
        $('#footerTimeVsThreads .legendColorBox > div').each(function(i){
            $(this).clone().prependTo(choiceContainer.find("li").eq(i));
        });
    }
};

var bytesThroughputOverTimeInfos = {
        data : {"result": {"minY": 1656.6666666666667, "minX": 1.79685144E12, "maxY": 809033.9833333333, "series": [{"data": [[1.79685156E12, 77519.01666666666], [1.79685144E12, 754591.7166666667], [1.7968515E12, 809033.9833333333]], "isOverall": false, "label": "Bytes received per second", "isController": false}, {"data": [[1.79685156E12, 1656.6666666666667], [1.79685144E12, 16126.25], [1.7968515E12, 17290.0]], "isOverall": false, "label": "Bytes sent per second", "isController": false}], "supportsControllersDiscrimination": false, "granularity": 60000, "maxX": 1.79685156E12, "title": "Bytes Throughput Over Time"}},
        getOptions : function(){
            return {
                series: {
                    lines: {
                        show: true
                    },
                    points: {
                        show: true
                    }
                },
                xaxis: {
                    mode: "time",
                    timeformat: getTimeFormat(this.data.result.granularity),
                    axisLabel: getElapsedTimeLabel(this.data.result.granularity) ,
                    axisLabelUseCanvas: true,
                    axisLabelFontSizePixels: 12,
                    axisLabelFontFamily: 'Verdana, Arial',
                    axisLabelPadding: 20,
                },
                yaxis: {
                    axisLabel: "Bytes / sec",
                    axisLabelUseCanvas: true,
                    axisLabelFontSizePixels: 12,
                    axisLabelFontFamily: 'Verdana, Arial',
                    axisLabelPadding: 20,
                },
                legend: {
                    noColumns: 2,
                    show: true,
                    container: '#legendBytesThroughputOverTime'
                },
                selection: {
                    mode: "xy"
                },
                grid: {
                    hoverable: true // IMPORTANT! this is needed for tooltip to
                                    // work
                },
                tooltip: true,
                tooltipOpts: {
                    content: "%s at %x was %y"
                }
            };
        },
        createGraph : function() {
            var data = this.data;
            var dataset = prepareData(data.result.series, $("#choicesBytesThroughputOverTime"));
            var options = this.getOptions();
            prepareOptions(options, data);
            $.plot($("#flotBytesThroughputOverTime"), dataset, options);
            // setup overview
            $.plot($("#overviewBytesThroughputOverTime"), dataset, prepareOverviewOptions(options));
        }
};

// Bytes throughput Over Time
function refreshBytesThroughputOverTime(fixTimestamps) {
    var infos = bytesThroughputOverTimeInfos;
    prepareSeries(infos.data);
    if(fixTimestamps) {
        fixTimeStamps(infos.data.result.series, 7200000);
    }
    if(isGraph($("#flotBytesThroughputOverTime"))){
        infos.createGraph();
    }else{
        var choiceContainer = $("#choicesBytesThroughputOverTime");
        createLegend(choiceContainer, infos);
        infos.createGraph();
        setGraphZoomable("#flotBytesThroughputOverTime", "#overviewBytesThroughputOverTime");
        $('#footerBytesThroughputOverTime .legendColorBox > div').each(function(i){
            $(this).clone().prependTo(choiceContainer.find("li").eq(i));
        });
    }
}

var responseTimesOverTimeInfos = {
        data: {"result": {"minY": 428.7834507042252, "minX": 1.79685144E12, "maxY": 503.31899460188885, "series": [{"data": [[1.79685156E12, 428.7834507042252], [1.79685144E12, 456.3921143063842], [1.7968515E12, 503.31899460188885]], "isOverall": false, "label": "track", "isController": false}], "supportsControllersDiscrimination": true, "granularity": 60000, "maxX": 1.79685156E12, "title": "Response Time Over Time"}},
        getOptions: function(){
            return {
                series: {
                    lines: {
                        show: true
                    },
                    points: {
                        show: true
                    }
                },
                xaxis: {
                    mode: "time",
                    timeformat: getTimeFormat(this.data.result.granularity),
                    axisLabel: getElapsedTimeLabel(this.data.result.granularity),
                    axisLabelUseCanvas: true,
                    axisLabelFontSizePixels: 12,
                    axisLabelFontFamily: 'Verdana, Arial',
                    axisLabelPadding: 20,
                },
                yaxis: {
                    axisLabel: "Average response time in ms",
                    axisLabelUseCanvas: true,
                    axisLabelFontSizePixels: 12,
                    axisLabelFontFamily: 'Verdana, Arial',
                    axisLabelPadding: 20,
                },
                legend: {
                    noColumns: 2,
                    show: true,
                    container: '#legendResponseTimesOverTime'
                },
                selection: {
                    mode: 'xy'
                },
                grid: {
                    hoverable: true // IMPORTANT! this is needed for tooltip to
                                    // work
                },
                tooltip: true,
                tooltipOpts: {
                    content: "%s : at %x Average response time was %y ms"
                }
            };
        },
        createGraph: function() {
            var data = this.data;
            var dataset = prepareData(data.result.series, $("#choicesResponseTimesOverTime"));
            var options = this.getOptions();
            prepareOptions(options, data);
            $.plot($("#flotResponseTimesOverTime"), dataset, options);
            // setup overview
            $.plot($("#overviewResponseTimesOverTime"), dataset, prepareOverviewOptions(options));
        }
};

// Response Times Over Time
function refreshResponseTimeOverTime(fixTimestamps) {
    var infos = responseTimesOverTimeInfos;
    prepareSeries(infos.data);
    if(infos.data.result.series.length == 0) {
        setEmptyGraph("#bodyResponseTimeOverTime");
        return;
    }
    if(fixTimestamps) {
        fixTimeStamps(infos.data.result.series, 7200000);
    }
    if(isGraph($("#flotResponseTimesOverTime"))){
        infos.createGraph();
    }else{
        var choiceContainer = $("#choicesResponseTimesOverTime");
        createLegend(choiceContainer, infos);
        infos.createGraph();
        setGraphZoomable("#flotResponseTimesOverTime", "#overviewResponseTimesOverTime");
        $('#footerResponseTimesOverTime .legendColorBox > div').each(function(i){
            $(this).clone().prependTo(choiceContainer.find("li").eq(i));
        });
    }
};

var latenciesOverTimeInfos = {
        data: {"result": {"minY": 428.76936619718356, "minX": 1.79685144E12, "maxY": 503.3093792172745, "series": [{"data": [[1.79685156E12, 428.76936619718356], [1.79685144E12, 456.35756918068387], [1.7968515E12, 503.3093792172745]], "isOverall": false, "label": "track", "isController": false}], "supportsControllersDiscrimination": true, "granularity": 60000, "maxX": 1.79685156E12, "title": "Latencies Over Time"}},
        getOptions: function() {
            return {
                series: {
                    lines: {
                        show: true
                    },
                    points: {
                        show: true
                    }
                },
                xaxis: {
                    mode: "time",
                    timeformat: getTimeFormat(this.data.result.granularity),
                    axisLabel: getElapsedTimeLabel(this.data.result.granularity),
                    axisLabelUseCanvas: true,
                    axisLabelFontSizePixels: 12,
                    axisLabelFontFamily: 'Verdana, Arial',
                    axisLabelPadding: 20,
                },
                yaxis: {
                    axisLabel: "Average response latencies in ms",
                    axisLabelUseCanvas: true,
                    axisLabelFontSizePixels: 12,
                    axisLabelFontFamily: 'Verdana, Arial',
                    axisLabelPadding: 20,
                },
                legend: {
                    noColumns: 2,
                    show: true,
                    container: '#legendLatenciesOverTime'
                },
                selection: {
                    mode: 'xy'
                },
                grid: {
                    hoverable: true // IMPORTANT! this is needed for tooltip to
                                    // work
                },
                tooltip: true,
                tooltipOpts: {
                    content: "%s : at %x Average latency was %y ms"
                }
            };
        },
        createGraph: function () {
            var data = this.data;
            var dataset = prepareData(data.result.series, $("#choicesLatenciesOverTime"));
            var options = this.getOptions();
            prepareOptions(options, data);
            $.plot($("#flotLatenciesOverTime"), dataset, options);
            // setup overview
            $.plot($("#overviewLatenciesOverTime"), dataset, prepareOverviewOptions(options));
        }
};

// Latencies Over Time
function refreshLatenciesOverTime(fixTimestamps) {
    var infos = latenciesOverTimeInfos;
    prepareSeries(infos.data);
    if(infos.data.result.series.length == 0) {
        setEmptyGraph("#bodyLatenciesOverTime");
        return;
    }
    if(fixTimestamps) {
        fixTimeStamps(infos.data.result.series, 7200000);
    }
    if(isGraph($("#flotLatenciesOverTime"))) {
        infos.createGraph();
    }else {
        var choiceContainer = $("#choicesLatenciesOverTime");
        createLegend(choiceContainer, infos);
        infos.createGraph();
        setGraphZoomable("#flotLatenciesOverTime", "#overviewLatenciesOverTime");
        $('#footerLatenciesOverTime .legendColorBox > div').each(function(i){
            $(this).clone().prependTo(choiceContainer.find("li").eq(i));
        });
    }
};

var connectTimeOverTimeInfos = {
        data: {"result": {"minY": 0.0, "minX": 1.79685144E12, "maxY": 2.511470985155189, "series": [{"data": [[1.79685156E12, 0.0], [1.79685144E12, 2.3275456682944564], [1.7968515E12, 2.511470985155189]], "isOverall": false, "label": "track", "isController": false}], "supportsControllersDiscrimination": true, "granularity": 60000, "maxX": 1.79685156E12, "title": "Connect Time Over Time"}},
        getOptions: function() {
            return {
                series: {
                    lines: {
                        show: true
                    },
                    points: {
                        show: true
                    }
                },
                xaxis: {
                    mode: "time",
                    timeformat: getTimeFormat(this.data.result.granularity),
                    axisLabel: getConnectTimeLabel(this.data.result.granularity),
                    axisLabelUseCanvas: true,
                    axisLabelFontSizePixels: 12,
                    axisLabelFontFamily: 'Verdana, Arial',
                    axisLabelPadding: 20,
                },
                yaxis: {
                    axisLabel: "Average Connect Time in ms",
                    axisLabelUseCanvas: true,
                    axisLabelFontSizePixels: 12,
                    axisLabelFontFamily: 'Verdana, Arial',
                    axisLabelPadding: 20,
                },
                legend: {
                    noColumns: 2,
                    show: true,
                    container: '#legendConnectTimeOverTime'
                },
                selection: {
                    mode: 'xy'
                },
                grid: {
                    hoverable: true // IMPORTANT! this is needed for tooltip to
                                    // work
                },
                tooltip: true,
                tooltipOpts: {
                    content: "%s : at %x Average connect time was %y ms"
                }
            };
        },
        createGraph: function () {
            var data = this.data;
            var dataset = prepareData(data.result.series, $("#choicesConnectTimeOverTime"));
            var options = this.getOptions();
            prepareOptions(options, data);
            $.plot($("#flotConnectTimeOverTime"), dataset, options);
            // setup overview
            $.plot($("#overviewConnectTimeOverTime"), dataset, prepareOverviewOptions(options));
        }
};

// Connect Time Over Time
function refreshConnectTimeOverTime(fixTimestamps) {
    var infos = connectTimeOverTimeInfos;
    prepareSeries(infos.data);
    if(infos.data.result.series.length == 0) {
        setEmptyGraph("#bodyConnectTimeOverTime");
        return;
    }
    if(fixTimestamps) {
        fixTimeStamps(infos.data.result.series, 7200000);
    }
    if(isGraph($("#flotConnectTimeOverTime"))) {
        infos.createGraph();
    }else {
        var choiceContainer = $("#choicesConnectTimeOverTime");
        createLegend(choiceContainer, infos);
        infos.createGraph();
        setGraphZoomable("#flotConnectTimeOverTime", "#overviewConnectTimeOverTime");
        $('#footerConnectTimeOverTime .legendColorBox > div').each(function(i){
            $(this).clone().prependTo(choiceContainer.find("li").eq(i));
        });
    }
};

var responseTimePercentilesOverTimeInfos = {
        data: {"result": {"minY": 21.0, "minX": 1.79685144E12, "maxY": 1373.0, "series": [{"data": [[1.79685156E12, 858.0], [1.79685144E12, 1373.0], [1.7968515E12, 1143.0]], "isOverall": false, "label": "Max", "isController": false}, {"data": [[1.79685156E12, 547.0], [1.79685144E12, 687.0], [1.7968515E12, 708.0]], "isOverall": false, "label": "90th percentile", "isController": false}, {"data": [[1.79685156E12, 844.5499999999997], [1.79685144E12, 900.0], [1.7968515E12, 929.0]], "isOverall": false, "label": "99th percentile", "isController": false}, {"data": [[1.79685156E12, 717.649999999999], [1.79685144E12, 802.5], [1.7968515E12, 810.5500000000002]], "isOverall": false, "label": "95th percentile", "isController": false}, {"data": [[1.79685156E12, 293.0], [1.79685144E12, 21.0], [1.7968515E12, 294.0]], "isOverall": false, "label": "Min", "isController": false}, {"data": [[1.79685156E12, 394.0], [1.79685144E12, 416.0], [1.7968515E12, 469.0]], "isOverall": false, "label": "Median", "isController": false}], "supportsControllersDiscrimination": false, "granularity": 60000, "maxX": 1.79685156E12, "title": "Response Time Percentiles Over Time (successful requests only)"}},
        getOptions: function() {
            return {
                series: {
                    lines: {
                        show: true,
                        fill: true
                    },
                    points: {
                        show: true
                    }
                },
                xaxis: {
                    mode: "time",
                    timeformat: getTimeFormat(this.data.result.granularity),
                    axisLabel: getElapsedTimeLabel(this.data.result.granularity),
                    axisLabelUseCanvas: true,
                    axisLabelFontSizePixels: 12,
                    axisLabelFontFamily: 'Verdana, Arial',
                    axisLabelPadding: 20,
                },
                yaxis: {
                    axisLabel: "Response Time in ms",
                    axisLabelUseCanvas: true,
                    axisLabelFontSizePixels: 12,
                    axisLabelFontFamily: 'Verdana, Arial',
                    axisLabelPadding: 20,
                },
                legend: {
                    noColumns: 2,
                    show: true,
                    container: '#legendResponseTimePercentilesOverTime'
                },
                selection: {
                    mode: 'xy'
                },
                grid: {
                    hoverable: true // IMPORTANT! this is needed for tooltip to
                                    // work
                },
                tooltip: true,
                tooltipOpts: {
                    content: "%s : at %x Response time was %y ms"
                }
            };
        },
        createGraph: function () {
            var data = this.data;
            var dataset = prepareData(data.result.series, $("#choicesResponseTimePercentilesOverTime"));
            var options = this.getOptions();
            prepareOptions(options, data);
            $.plot($("#flotResponseTimePercentilesOverTime"), dataset, options);
            // setup overview
            $.plot($("#overviewResponseTimePercentilesOverTime"), dataset, prepareOverviewOptions(options));
        }
};

// Response Time Percentiles Over Time
function refreshResponseTimePercentilesOverTime(fixTimestamps) {
    var infos = responseTimePercentilesOverTimeInfos;
    prepareSeries(infos.data);
    if(fixTimestamps) {
        fixTimeStamps(infos.data.result.series, 7200000);
    }
    if(isGraph($("#flotResponseTimePercentilesOverTime"))) {
        infos.createGraph();
    }else {
        var choiceContainer = $("#choicesResponseTimePercentilesOverTime");
        createLegend(choiceContainer, infos);
        infos.createGraph();
        setGraphZoomable("#flotResponseTimePercentilesOverTime", "#overviewResponseTimePercentilesOverTime");
        $('#footerResponseTimePercentilesOverTime .legendColorBox > div').each(function(i){
            $(this).clone().prependTo(choiceContainer.find("li").eq(i));
        });
    }
};


var responseTimeVsRequestInfos = {
    data: {"result": {"minY": 55.0, "minX": 41.0, "maxY": 951.0, "series": [{"data": [[41.0, 55.0], [43.0, 951.0], [52.0, 591.0], [57.0, 219.0], [58.0, 718.5], [59.0, 823.0], [61.0, 693.0], [62.0, 776.5], [63.0, 746.0], [66.0, 757.5], [71.0, 630.0], [73.0, 460.0], [75.0, 614.0], [78.0, 765.0], [79.0, 718.5], [76.0, 525.5], [80.0, 605.5], [82.0, 401.0], [81.0, 705.0], [83.0, 614.0], [86.0, 514.0], [87.0, 625.0], [85.0, 403.0], [91.0, 545.0], [89.0, 344.0], [93.0, 473.0], [95.0, 560.0], [97.0, 463.0], [98.0, 574.5], [96.0, 426.0], [101.0, 470.0], [103.0, 477.0], [102.0, 524.5], [107.0, 428.0], [106.0, 423.5], [105.0, 442.0], [104.0, 489.5], [110.0, 412.0], [108.0, 536.0], [109.0, 411.0], [111.0, 444.0], [115.0, 383.0], [113.0, 407.0], [112.0, 419.0], [114.0, 430.0], [118.0, 357.0], [116.0, 411.0], [119.0, 403.0], [117.0, 416.0], [121.0, 409.0], [120.0, 376.0], [123.0, 403.0], [122.0, 401.0], [126.0, 157.5], [124.0, 394.0], [129.0, 366.0], [131.0, 389.0], [135.0, 359.0], [128.0, 429.0], [132.0, 342.0]], "isOverall": false, "label": "Successes", "isController": false}], "supportsControllersDiscrimination": false, "granularity": 1000, "maxX": 135.0, "title": "Response Time Vs Request"}},
    getOptions: function() {
        return {
            series: {
                lines: {
                    show: false
                },
                points: {
                    show: true
                }
            },
            xaxis: {
                axisLabel: "Global number of requests per second",
                axisLabelUseCanvas: true,
                axisLabelFontSizePixels: 12,
                axisLabelFontFamily: 'Verdana, Arial',
                axisLabelPadding: 20,
            },
            yaxis: {
                axisLabel: "Median Response Time in ms",
                axisLabelUseCanvas: true,
                axisLabelFontSizePixels: 12,
                axisLabelFontFamily: 'Verdana, Arial',
                axisLabelPadding: 20,
            },
            legend: {
                noColumns: 2,
                show: true,
                container: '#legendResponseTimeVsRequest'
            },
            selection: {
                mode: 'xy'
            },
            grid: {
                hoverable: true // IMPORTANT! this is needed for tooltip to work
            },
            tooltip: true,
            tooltipOpts: {
                content: "%s : Median response time at %x req/s was %y ms"
            },
            colors: ["#9ACD32", "#FF6347"]
        };
    },
    createGraph: function () {
        var data = this.data;
        var dataset = prepareData(data.result.series, $("#choicesResponseTimeVsRequest"));
        var options = this.getOptions();
        prepareOptions(options, data);
        $.plot($("#flotResponseTimeVsRequest"), dataset, options);
        // setup overview
        $.plot($("#overviewResponseTimeVsRequest"), dataset, prepareOverviewOptions(options));

    }
};

// Response Time vs Request
function refreshResponseTimeVsRequest() {
    var infos = responseTimeVsRequestInfos;
    prepareSeries(infos.data);
    if (isGraph($("#flotResponseTimeVsRequest"))){
        infos.createGraph();
    }else{
        var choiceContainer = $("#choicesResponseTimeVsRequest");
        createLegend(choiceContainer, infos);
        infos.createGraph();
        setGraphZoomable("#flotResponseTimeVsRequest", "#overviewResponseTimeVsRequest");
        $('#footerResponseRimeVsRequest .legendColorBox > div').each(function(i){
            $(this).clone().prependTo(choiceContainer.find("li").eq(i));
        });
    }
};


var latenciesVsRequestInfos = {
    data: {"result": {"minY": 55.0, "minX": 41.0, "maxY": 951.0, "series": [{"data": [[41.0, 55.0], [43.0, 951.0], [52.0, 591.0], [57.0, 219.0], [58.0, 718.5], [59.0, 823.0], [61.0, 693.0], [62.0, 776.5], [63.0, 746.0], [66.0, 757.5], [71.0, 630.0], [73.0, 459.5], [75.0, 614.0], [78.0, 765.0], [79.0, 718.5], [76.0, 525.5], [80.0, 605.5], [82.0, 401.0], [81.0, 705.0], [83.0, 614.0], [86.0, 514.0], [87.0, 625.0], [85.0, 403.0], [91.0, 545.0], [89.0, 344.0], [93.0, 473.0], [95.0, 560.0], [97.0, 463.0], [98.0, 574.5], [96.0, 426.0], [101.0, 470.0], [103.0, 477.0], [102.0, 524.5], [107.0, 428.0], [106.0, 423.5], [105.0, 442.0], [104.0, 489.5], [110.0, 412.0], [108.0, 535.5], [109.0, 411.0], [111.0, 444.0], [115.0, 383.0], [113.0, 407.0], [112.0, 419.0], [114.0, 430.0], [118.0, 357.0], [116.0, 411.0], [119.0, 403.0], [117.0, 416.0], [121.0, 409.0], [120.0, 376.0], [123.0, 403.0], [122.0, 401.0], [126.0, 157.5], [124.0, 394.0], [129.0, 366.0], [131.0, 388.5], [135.0, 359.0], [128.0, 429.0], [132.0, 342.0]], "isOverall": false, "label": "Successes", "isController": false}], "supportsControllersDiscrimination": false, "granularity": 1000, "maxX": 135.0, "title": "Latencies Vs Request"}},
    getOptions: function() {
        return{
            series: {
                lines: {
                    show: false
                },
                points: {
                    show: true
                }
            },
            xaxis: {
                axisLabel: "Global number of requests per second",
                axisLabelUseCanvas: true,
                axisLabelFontSizePixels: 12,
                axisLabelFontFamily: 'Verdana, Arial',
                axisLabelPadding: 20,
            },
            yaxis: {
                axisLabel: "Median Latency in ms",
                axisLabelUseCanvas: true,
                axisLabelFontSizePixels: 12,
                axisLabelFontFamily: 'Verdana, Arial',
                axisLabelPadding: 20,
            },
            legend: { noColumns: 2,show: true, container: '#legendLatencyVsRequest' },
            selection: {
                mode: 'xy'
            },
            grid: {
                hoverable: true // IMPORTANT! this is needed for tooltip to work
            },
            tooltip: true,
            tooltipOpts: {
                content: "%s : Median Latency time at %x req/s was %y ms"
            },
            colors: ["#9ACD32", "#FF6347"]
        };
    },
    createGraph: function () {
        var data = this.data;
        var dataset = prepareData(data.result.series, $("#choicesLatencyVsRequest"));
        var options = this.getOptions();
        prepareOptions(options, data);
        $.plot($("#flotLatenciesVsRequest"), dataset, options);
        // setup overview
        $.plot($("#overviewLatenciesVsRequest"), dataset, prepareOverviewOptions(options));
    }
};

// Latencies vs Request
function refreshLatenciesVsRequest() {
        var infos = latenciesVsRequestInfos;
        prepareSeries(infos.data);
        if(isGraph($("#flotLatenciesVsRequest"))){
            infos.createGraph();
        }else{
            var choiceContainer = $("#choicesLatencyVsRequest");
            createLegend(choiceContainer, infos);
            infos.createGraph();
            setGraphZoomable("#flotLatenciesVsRequest", "#overviewLatenciesVsRequest");
            $('#footerLatenciesVsRequest .legendColorBox > div').each(function(i){
                $(this).clone().prependTo(choiceContainer.find("li").eq(i));
            });
        }
};

var hitsPerSecondInfos = {
        data: {"result": {"minY": 8.633333333333333, "minX": 1.79685144E12, "maxY": 98.8, "series": [{"data": [[1.79685156E12, 8.633333333333333], [1.79685144E12, 92.98333333333333], [1.7968515E12, 98.8]], "isOverall": false, "label": "hitsPerSecond", "isController": false}], "supportsControllersDiscrimination": false, "granularity": 60000, "maxX": 1.79685156E12, "title": "Hits Per Second"}},
        getOptions: function() {
            return {
                series: {
                    lines: {
                        show: true
                    },
                    points: {
                        show: true
                    }
                },
                xaxis: {
                    mode: "time",
                    timeformat: getTimeFormat(this.data.result.granularity),
                    axisLabel: getElapsedTimeLabel(this.data.result.granularity),
                    axisLabelUseCanvas: true,
                    axisLabelFontSizePixels: 12,
                    axisLabelFontFamily: 'Verdana, Arial',
                    axisLabelPadding: 20,
                },
                yaxis: {
                    axisLabel: "Number of hits / sec",
                    axisLabelUseCanvas: true,
                    axisLabelFontSizePixels: 12,
                    axisLabelFontFamily: 'Verdana, Arial',
                    axisLabelPadding: 20
                },
                legend: {
                    noColumns: 2,
                    show: true,
                    container: "#legendHitsPerSecond"
                },
                selection: {
                    mode : 'xy'
                },
                grid: {
                    hoverable: true // IMPORTANT! this is needed for tooltip to
                                    // work
                },
                tooltip: true,
                tooltipOpts: {
                    content: "%s at %x was %y.2 hits/sec"
                }
            };
        },
        createGraph: function createGraph() {
            var data = this.data;
            var dataset = prepareData(data.result.series, $("#choicesHitsPerSecond"));
            var options = this.getOptions();
            prepareOptions(options, data);
            $.plot($("#flotHitsPerSecond"), dataset, options);
            // setup overview
            $.plot($("#overviewHitsPerSecond"), dataset, prepareOverviewOptions(options));
        }
};

// Hits per second
function refreshHitsPerSecond(fixTimestamps) {
    var infos = hitsPerSecondInfos;
    prepareSeries(infos.data);
    if(fixTimestamps) {
        fixTimeStamps(infos.data.result.series, 7200000);
    }
    if (isGraph($("#flotHitsPerSecond"))){
        infos.createGraph();
    }else{
        var choiceContainer = $("#choicesHitsPerSecond");
        createLegend(choiceContainer, infos);
        infos.createGraph();
        setGraphZoomable("#flotHitsPerSecond", "#overviewHitsPerSecond");
        $('#footerHitsPerSecond .legendColorBox > div').each(function(i){
            $(this).clone().prependTo(choiceContainer.find("li").eq(i));
        });
    }
}

var codesPerSecondInfos = {
        data: {"result": {"minY": 9.466666666666667, "minX": 1.79685144E12, "maxY": 98.8, "series": [{"data": [[1.79685156E12, 9.466666666666667], [1.79685144E12, 92.15], [1.7968515E12, 98.8]], "isOverall": false, "label": "200", "isController": false}], "supportsControllersDiscrimination": false, "granularity": 60000, "maxX": 1.79685156E12, "title": "Codes Per Second"}},
        getOptions: function(){
            return {
                series: {
                    lines: {
                        show: true
                    },
                    points: {
                        show: true
                    }
                },
                xaxis: {
                    mode: "time",
                    timeformat: getTimeFormat(this.data.result.granularity),
                    axisLabel: getElapsedTimeLabel(this.data.result.granularity),
                    axisLabelUseCanvas: true,
                    axisLabelFontSizePixels: 12,
                    axisLabelFontFamily: 'Verdana, Arial',
                    axisLabelPadding: 20,
                },
                yaxis: {
                    axisLabel: "Number of responses / sec",
                    axisLabelUseCanvas: true,
                    axisLabelFontSizePixels: 12,
                    axisLabelFontFamily: 'Verdana, Arial',
                    axisLabelPadding: 20,
                },
                legend: {
                    noColumns: 2,
                    show: true,
                    container: "#legendCodesPerSecond"
                },
                selection: {
                    mode: 'xy'
                },
                grid: {
                    hoverable: true // IMPORTANT! this is needed for tooltip to
                                    // work
                },
                tooltip: true,
                tooltipOpts: {
                    content: "Number of Response Codes %s at %x was %y.2 responses / sec"
                }
            };
        },
    createGraph: function() {
        var data = this.data;
        var dataset = prepareData(data.result.series, $("#choicesCodesPerSecond"));
        var options = this.getOptions();
        prepareOptions(options, data);
        $.plot($("#flotCodesPerSecond"), dataset, options);
        // setup overview
        $.plot($("#overviewCodesPerSecond"), dataset, prepareOverviewOptions(options));
    }
};

// Codes per second
function refreshCodesPerSecond(fixTimestamps) {
    var infos = codesPerSecondInfos;
    prepareSeries(infos.data);
    if(fixTimestamps) {
        fixTimeStamps(infos.data.result.series, 7200000);
    }
    if(isGraph($("#flotCodesPerSecond"))){
        infos.createGraph();
    }else{
        var choiceContainer = $("#choicesCodesPerSecond");
        createLegend(choiceContainer, infos);
        infos.createGraph();
        setGraphZoomable("#flotCodesPerSecond", "#overviewCodesPerSecond");
        $('#footerCodesPerSecond .legendColorBox > div').each(function(i){
            $(this).clone().prependTo(choiceContainer.find("li").eq(i));
        });
    }
};

var transactionsPerSecondInfos = {
        data: {"result": {"minY": 9.466666666666667, "minX": 1.79685144E12, "maxY": 98.8, "series": [{"data": [[1.79685156E12, 9.466666666666667], [1.79685144E12, 92.15], [1.7968515E12, 98.8]], "isOverall": false, "label": "track-success", "isController": false}], "supportsControllersDiscrimination": true, "granularity": 60000, "maxX": 1.79685156E12, "title": "Transactions Per Second"}},
        getOptions: function(){
            return {
                series: {
                    lines: {
                        show: true
                    },
                    points: {
                        show: true
                    }
                },
                xaxis: {
                    mode: "time",
                    timeformat: getTimeFormat(this.data.result.granularity),
                    axisLabel: getElapsedTimeLabel(this.data.result.granularity),
                    axisLabelUseCanvas: true,
                    axisLabelFontSizePixels: 12,
                    axisLabelFontFamily: 'Verdana, Arial',
                    axisLabelPadding: 20,
                },
                yaxis: {
                    axisLabel: "Number of transactions / sec",
                    axisLabelUseCanvas: true,
                    axisLabelFontSizePixels: 12,
                    axisLabelFontFamily: 'Verdana, Arial',
                    axisLabelPadding: 20
                },
                legend: {
                    noColumns: 2,
                    show: true,
                    container: "#legendTransactionsPerSecond"
                },
                selection: {
                    mode: 'xy'
                },
                grid: {
                    hoverable: true // IMPORTANT! this is needed for tooltip to
                                    // work
                },
                tooltip: true,
                tooltipOpts: {
                    content: "%s at %x was %y transactions / sec"
                }
            };
        },
    createGraph: function () {
        var data = this.data;
        var dataset = prepareData(data.result.series, $("#choicesTransactionsPerSecond"));
        var options = this.getOptions();
        prepareOptions(options, data);
        $.plot($("#flotTransactionsPerSecond"), dataset, options);
        // setup overview
        $.plot($("#overviewTransactionsPerSecond"), dataset, prepareOverviewOptions(options));
    }
};

// Transactions per second
function refreshTransactionsPerSecond(fixTimestamps) {
    var infos = transactionsPerSecondInfos;
    prepareSeries(infos.data);
    if(infos.data.result.series.length == 0) {
        setEmptyGraph("#bodyTransactionsPerSecond");
        return;
    }
    if(fixTimestamps) {
        fixTimeStamps(infos.data.result.series, 7200000);
    }
    if(isGraph($("#flotTransactionsPerSecond"))){
        infos.createGraph();
    }else{
        var choiceContainer = $("#choicesTransactionsPerSecond");
        createLegend(choiceContainer, infos);
        infos.createGraph();
        setGraphZoomable("#flotTransactionsPerSecond", "#overviewTransactionsPerSecond");
        $('#footerTransactionsPerSecond .legendColorBox > div').each(function(i){
            $(this).clone().prependTo(choiceContainer.find("li").eq(i));
        });
    }
};

var totalTPSInfos = {
        data: {"result": {"minY": 9.466666666666667, "minX": 1.79685144E12, "maxY": 98.8, "series": [{"data": [[1.79685156E12, 9.466666666666667], [1.79685144E12, 92.15], [1.7968515E12, 98.8]], "isOverall": false, "label": "Transaction-success", "isController": false}, {"data": [], "isOverall": false, "label": "Transaction-failure", "isController": false}], "supportsControllersDiscrimination": true, "granularity": 60000, "maxX": 1.79685156E12, "title": "Total Transactions Per Second"}},
        getOptions: function(){
            return {
                series: {
                    lines: {
                        show: true
                    },
                    points: {
                        show: true
                    }
                },
                xaxis: {
                    mode: "time",
                    timeformat: getTimeFormat(this.data.result.granularity),
                    axisLabel: getElapsedTimeLabel(this.data.result.granularity),
                    axisLabelUseCanvas: true,
                    axisLabelFontSizePixels: 12,
                    axisLabelFontFamily: 'Verdana, Arial',
                    axisLabelPadding: 20,
                },
                yaxis: {
                    axisLabel: "Number of transactions / sec",
                    axisLabelUseCanvas: true,
                    axisLabelFontSizePixels: 12,
                    axisLabelFontFamily: 'Verdana, Arial',
                    axisLabelPadding: 20
                },
                legend: {
                    noColumns: 2,
                    show: true,
                    container: "#legendTotalTPS"
                },
                selection: {
                    mode: 'xy'
                },
                grid: {
                    hoverable: true // IMPORTANT! this is needed for tooltip to
                                    // work
                },
                tooltip: true,
                tooltipOpts: {
                    content: "%s at %x was %y transactions / sec"
                },
                colors: ["#9ACD32", "#FF6347"]
            };
        },
    createGraph: function () {
        var data = this.data;
        var dataset = prepareData(data.result.series, $("#choicesTotalTPS"));
        var options = this.getOptions();
        prepareOptions(options, data);
        $.plot($("#flotTotalTPS"), dataset, options);
        // setup overview
        $.plot($("#overviewTotalTPS"), dataset, prepareOverviewOptions(options));
    }
};

// Total Transactions per second
function refreshTotalTPS(fixTimestamps) {
    var infos = totalTPSInfos;
    // We want to ignore seriesFilter
    prepareSeries(infos.data, false, true);
    if(fixTimestamps) {
        fixTimeStamps(infos.data.result.series, 7200000);
    }
    if(isGraph($("#flotTotalTPS"))){
        infos.createGraph();
    }else{
        var choiceContainer = $("#choicesTotalTPS");
        createLegend(choiceContainer, infos);
        infos.createGraph();
        setGraphZoomable("#flotTotalTPS", "#overviewTotalTPS");
        $('#footerTotalTPS .legendColorBox > div').each(function(i){
            $(this).clone().prependTo(choiceContainer.find("li").eq(i));
        });
    }
};

// Collapse the graph matching the specified DOM element depending the collapsed
// status
function collapse(elem, collapsed){
    if(collapsed){
        $(elem).parent().find(".fa-chevron-up").removeClass("fa-chevron-up").addClass("fa-chevron-down");
    } else {
        $(elem).parent().find(".fa-chevron-down").removeClass("fa-chevron-down").addClass("fa-chevron-up");
        if (elem.id == "bodyBytesThroughputOverTime") {
            if (isGraph($(elem).find('.flot-chart-content')) == false) {
                refreshBytesThroughputOverTime(true);
            }
            document.location.href="#bytesThroughputOverTime";
        } else if (elem.id == "bodyLatenciesOverTime") {
            if (isGraph($(elem).find('.flot-chart-content')) == false) {
                refreshLatenciesOverTime(true);
            }
            document.location.href="#latenciesOverTime";
        } else if (elem.id == "bodyCustomGraph") {
            if (isGraph($(elem).find('.flot-chart-content')) == false) {
                refreshCustomGraph(true);
            }
            document.location.href="#responseCustomGraph";
        } else if (elem.id == "bodyConnectTimeOverTime") {
            if (isGraph($(elem).find('.flot-chart-content')) == false) {
                refreshConnectTimeOverTime(true);
            }
            document.location.href="#connectTimeOverTime";
        } else if (elem.id == "bodyResponseTimePercentilesOverTime") {
            if (isGraph($(elem).find('.flot-chart-content')) == false) {
                refreshResponseTimePercentilesOverTime(true);
            }
            document.location.href="#responseTimePercentilesOverTime";
        } else if (elem.id == "bodyResponseTimeDistribution") {
            if (isGraph($(elem).find('.flot-chart-content')) == false) {
                refreshResponseTimeDistribution();
            }
            document.location.href="#responseTimeDistribution" ;
        } else if (elem.id == "bodySyntheticResponseTimeDistribution") {
            if (isGraph($(elem).find('.flot-chart-content')) == false) {
                refreshSyntheticResponseTimeDistribution();
            }
            document.location.href="#syntheticResponseTimeDistribution" ;
        } else if (elem.id == "bodyActiveThreadsOverTime") {
            if (isGraph($(elem).find('.flot-chart-content')) == false) {
                refreshActiveThreadsOverTime(true);
            }
            document.location.href="#activeThreadsOverTime";
        } else if (elem.id == "bodyTimeVsThreads") {
            if (isGraph($(elem).find('.flot-chart-content')) == false) {
                refreshTimeVsThreads();
            }
            document.location.href="#timeVsThreads" ;
        } else if (elem.id == "bodyCodesPerSecond") {
            if (isGraph($(elem).find('.flot-chart-content')) == false) {
                refreshCodesPerSecond(true);
            }
            document.location.href="#codesPerSecond";
        } else if (elem.id == "bodyTransactionsPerSecond") {
            if (isGraph($(elem).find('.flot-chart-content')) == false) {
                refreshTransactionsPerSecond(true);
            }
            document.location.href="#transactionsPerSecond";
        } else if (elem.id == "bodyTotalTPS") {
            if (isGraph($(elem).find('.flot-chart-content')) == false) {
                refreshTotalTPS(true);
            }
            document.location.href="#totalTPS";
        } else if (elem.id == "bodyResponseTimeVsRequest") {
            if (isGraph($(elem).find('.flot-chart-content')) == false) {
                refreshResponseTimeVsRequest();
            }
            document.location.href="#responseTimeVsRequest";
        } else if (elem.id == "bodyLatenciesVsRequest") {
            if (isGraph($(elem).find('.flot-chart-content')) == false) {
                refreshLatenciesVsRequest();
            }
            document.location.href="#latencyVsRequest";
        }
    }
}

/*
 * Activates or deactivates all series of the specified graph (represented by id parameter)
 * depending on checked argument.
 */
function toggleAll(id, checked){
    var placeholder = document.getElementById(id);

    var cases = $(placeholder).find(':checkbox');
    cases.prop('checked', checked);
    $(cases).parent().children().children().toggleClass("legend-disabled", !checked);

    var choiceContainer;
    if ( id == "choicesBytesThroughputOverTime"){
        choiceContainer = $("#choicesBytesThroughputOverTime");
        refreshBytesThroughputOverTime(false);
    } else if(id == "choicesResponseTimesOverTime"){
        choiceContainer = $("#choicesResponseTimesOverTime");
        refreshResponseTimeOverTime(false);
    }else if(id == "choicesResponseCustomGraph"){
        choiceContainer = $("#choicesResponseCustomGraph");
        refreshCustomGraph(false);
    } else if ( id == "choicesLatenciesOverTime"){
        choiceContainer = $("#choicesLatenciesOverTime");
        refreshLatenciesOverTime(false);
    } else if ( id == "choicesConnectTimeOverTime"){
        choiceContainer = $("#choicesConnectTimeOverTime");
        refreshConnectTimeOverTime(false);
    } else if ( id == "choicesResponseTimePercentilesOverTime"){
        choiceContainer = $("#choicesResponseTimePercentilesOverTime");
        refreshResponseTimePercentilesOverTime(false);
    } else if ( id == "choicesResponseTimePercentiles"){
        choiceContainer = $("#choicesResponseTimePercentiles");
        refreshResponseTimePercentiles();
    } else if(id == "choicesActiveThreadsOverTime"){
        choiceContainer = $("#choicesActiveThreadsOverTime");
        refreshActiveThreadsOverTime(false);
    } else if ( id == "choicesTimeVsThreads"){
        choiceContainer = $("#choicesTimeVsThreads");
        refreshTimeVsThreads();
    } else if ( id == "choicesSyntheticResponseTimeDistribution"){
        choiceContainer = $("#choicesSyntheticResponseTimeDistribution");
        refreshSyntheticResponseTimeDistribution();
    } else if ( id == "choicesResponseTimeDistribution"){
        choiceContainer = $("#choicesResponseTimeDistribution");
        refreshResponseTimeDistribution();
    } else if ( id == "choicesHitsPerSecond"){
        choiceContainer = $("#choicesHitsPerSecond");
        refreshHitsPerSecond(false);
    } else if(id == "choicesCodesPerSecond"){
        choiceContainer = $("#choicesCodesPerSecond");
        refreshCodesPerSecond(false);
    } else if ( id == "choicesTransactionsPerSecond"){
        choiceContainer = $("#choicesTransactionsPerSecond");
        refreshTransactionsPerSecond(false);
    } else if ( id == "choicesTotalTPS"){
        choiceContainer = $("#choicesTotalTPS");
        refreshTotalTPS(false);
    } else if ( id == "choicesResponseTimeVsRequest"){
        choiceContainer = $("#choicesResponseTimeVsRequest");
        refreshResponseTimeVsRequest();
    } else if ( id == "choicesLatencyVsRequest"){
        choiceContainer = $("#choicesLatencyVsRequest");
        refreshLatenciesVsRequest();
    }
    var color = checked ? "black" : "#818181";
    if(choiceContainer != null) {
        choiceContainer.find("label").each(function(){
            this.style.color = color;
        });
    }
}

