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
        data: {"result": {"minY": 20.0, "minX": 0.0, "maxY": 1298.0, "series": [{"data": [[0.0, 20.0], [0.1, 29.0], [0.2, 38.0], [0.3, 56.0], [0.4, 69.0], [0.5, 77.0], [0.6, 84.0], [0.7, 92.0], [0.8, 99.0], [0.9, 101.0], [1.0, 107.0], [1.1, 110.0], [1.2, 115.0], [1.3, 119.0], [1.4, 123.0], [1.5, 128.0], [1.6, 133.0], [1.7, 138.0], [1.8, 142.0], [1.9, 146.0], [2.0, 152.0], [2.1, 159.0], [2.2, 165.0], [2.3, 173.0], [2.4, 182.0], [2.5, 191.0], [2.6, 201.0], [2.7, 213.0], [2.8, 228.0], [2.9, 238.0], [3.0, 243.0], [3.1, 248.0], [3.2, 253.0], [3.3, 255.0], [3.4, 260.0], [3.5, 263.0], [3.6, 266.0], [3.7, 269.0], [3.8, 272.0], [3.9, 275.0], [4.0, 278.0], [4.1, 284.0], [4.2, 288.0], [4.3, 293.0], [4.4, 299.0], [4.5, 305.0], [4.6, 307.0], [4.7, 309.0], [4.8, 312.0], [4.9, 313.0], [5.0, 314.0], [5.1, 315.0], [5.2, 317.0], [5.3, 318.0], [5.4, 318.0], [5.5, 320.0], [5.6, 320.0], [5.7, 321.0], [5.8, 321.0], [5.9, 323.0], [6.0, 323.0], [6.1, 324.0], [6.2, 325.0], [6.3, 325.0], [6.4, 326.0], [6.5, 327.0], [6.6, 327.0], [6.7, 328.0], [6.8, 328.0], [6.9, 329.0], [7.0, 330.0], [7.1, 330.0], [7.2, 331.0], [7.3, 332.0], [7.4, 332.0], [7.5, 333.0], [7.6, 333.0], [7.7, 334.0], [7.8, 334.0], [7.9, 335.0], [8.0, 336.0], [8.1, 336.0], [8.2, 337.0], [8.3, 337.0], [8.4, 338.0], [8.5, 338.0], [8.6, 338.0], [8.7, 339.0], [8.8, 340.0], [8.9, 340.0], [9.0, 341.0], [9.1, 341.0], [9.2, 342.0], [9.3, 342.0], [9.4, 342.0], [9.5, 343.0], [9.6, 343.0], [9.7, 344.0], [9.8, 344.0], [9.9, 344.0], [10.0, 345.0], [10.1, 345.0], [10.2, 346.0], [10.3, 346.0], [10.4, 347.0], [10.5, 347.0], [10.6, 348.0], [10.7, 348.0], [10.8, 349.0], [10.9, 349.0], [11.0, 349.0], [11.1, 350.0], [11.2, 350.0], [11.3, 351.0], [11.4, 351.0], [11.5, 351.0], [11.6, 352.0], [11.7, 352.0], [11.8, 352.0], [11.9, 352.0], [12.0, 353.0], [12.1, 353.0], [12.2, 353.0], [12.3, 354.0], [12.4, 354.0], [12.5, 354.0], [12.6, 354.0], [12.7, 355.0], [12.8, 355.0], [12.9, 355.0], [13.0, 355.0], [13.1, 356.0], [13.2, 356.0], [13.3, 356.0], [13.4, 357.0], [13.5, 357.0], [13.6, 357.0], [13.7, 357.0], [13.8, 357.0], [13.9, 357.0], [14.0, 358.0], [14.1, 358.0], [14.2, 358.0], [14.3, 359.0], [14.4, 359.0], [14.5, 359.0], [14.6, 359.0], [14.7, 359.0], [14.8, 359.0], [14.9, 360.0], [15.0, 360.0], [15.1, 360.0], [15.2, 360.0], [15.3, 361.0], [15.4, 361.0], [15.5, 361.0], [15.6, 361.0], [15.7, 361.0], [15.8, 362.0], [15.9, 362.0], [16.0, 362.0], [16.1, 363.0], [16.2, 363.0], [16.3, 363.0], [16.4, 363.0], [16.5, 363.0], [16.6, 363.0], [16.7, 364.0], [16.8, 364.0], [16.9, 364.0], [17.0, 365.0], [17.1, 365.0], [17.2, 365.0], [17.3, 365.0], [17.4, 365.0], [17.5, 366.0], [17.6, 366.0], [17.7, 366.0], [17.8, 366.0], [17.9, 367.0], [18.0, 367.0], [18.1, 367.0], [18.2, 367.0], [18.3, 367.0], [18.4, 367.0], [18.5, 368.0], [18.6, 368.0], [18.7, 368.0], [18.8, 369.0], [18.9, 369.0], [19.0, 369.0], [19.1, 369.0], [19.2, 369.0], [19.3, 370.0], [19.4, 370.0], [19.5, 370.0], [19.6, 370.0], [19.7, 371.0], [19.8, 371.0], [19.9, 371.0], [20.0, 371.0], [20.1, 371.0], [20.2, 372.0], [20.3, 372.0], [20.4, 372.0], [20.5, 373.0], [20.6, 373.0], [20.7, 373.0], [20.8, 373.0], [20.9, 373.0], [21.0, 374.0], [21.1, 374.0], [21.2, 374.0], [21.3, 374.0], [21.4, 374.0], [21.5, 375.0], [21.6, 375.0], [21.7, 375.0], [21.8, 375.0], [21.9, 375.0], [22.0, 375.0], [22.1, 376.0], [22.2, 376.0], [22.3, 376.0], [22.4, 376.0], [22.5, 377.0], [22.6, 377.0], [22.7, 377.0], [22.8, 377.0], [22.9, 377.0], [23.0, 377.0], [23.1, 378.0], [23.2, 378.0], [23.3, 378.0], [23.4, 378.0], [23.5, 378.0], [23.6, 378.0], [23.7, 378.0], [23.8, 379.0], [23.9, 379.0], [24.0, 379.0], [24.1, 379.0], [24.2, 379.0], [24.3, 379.0], [24.4, 379.0], [24.5, 380.0], [24.6, 380.0], [24.7, 380.0], [24.8, 380.0], [24.9, 380.0], [25.0, 380.0], [25.1, 381.0], [25.2, 381.0], [25.3, 381.0], [25.4, 381.0], [25.5, 381.0], [25.6, 381.0], [25.7, 382.0], [25.8, 382.0], [25.9, 382.0], [26.0, 382.0], [26.1, 382.0], [26.2, 382.0], [26.3, 382.0], [26.4, 382.0], [26.5, 383.0], [26.6, 383.0], [26.7, 383.0], [26.8, 383.0], [26.9, 383.0], [27.0, 383.0], [27.1, 384.0], [27.2, 384.0], [27.3, 384.0], [27.4, 384.0], [27.5, 384.0], [27.6, 385.0], [27.7, 385.0], [27.8, 385.0], [27.9, 385.0], [28.0, 385.0], [28.1, 385.0], [28.2, 385.0], [28.3, 386.0], [28.4, 386.0], [28.5, 386.0], [28.6, 386.0], [28.7, 386.0], [28.8, 386.0], [28.9, 387.0], [29.0, 387.0], [29.1, 387.0], [29.2, 387.0], [29.3, 387.0], [29.4, 387.0], [29.5, 388.0], [29.6, 388.0], [29.7, 388.0], [29.8, 388.0], [29.9, 388.0], [30.0, 388.0], [30.1, 389.0], [30.2, 389.0], [30.3, 389.0], [30.4, 389.0], [30.5, 389.0], [30.6, 389.0], [30.7, 390.0], [30.8, 390.0], [30.9, 390.0], [31.0, 390.0], [31.1, 390.0], [31.2, 390.0], [31.3, 391.0], [31.4, 391.0], [31.5, 391.0], [31.6, 391.0], [31.7, 391.0], [31.8, 391.0], [31.9, 392.0], [32.0, 392.0], [32.1, 392.0], [32.2, 392.0], [32.3, 393.0], [32.4, 393.0], [32.5, 393.0], [32.6, 393.0], [32.7, 393.0], [32.8, 394.0], [32.9, 394.0], [33.0, 394.0], [33.1, 394.0], [33.2, 395.0], [33.3, 395.0], [33.4, 395.0], [33.5, 395.0], [33.6, 396.0], [33.7, 396.0], [33.8, 396.0], [33.9, 396.0], [34.0, 396.0], [34.1, 397.0], [34.2, 397.0], [34.3, 397.0], [34.4, 397.0], [34.5, 397.0], [34.6, 398.0], [34.7, 398.0], [34.8, 398.0], [34.9, 398.0], [35.0, 399.0], [35.1, 399.0], [35.2, 399.0], [35.3, 399.0], [35.4, 399.0], [35.5, 400.0], [35.6, 400.0], [35.7, 400.0], [35.8, 400.0], [35.9, 400.0], [36.0, 401.0], [36.1, 401.0], [36.2, 401.0], [36.3, 401.0], [36.4, 401.0], [36.5, 402.0], [36.6, 402.0], [36.7, 402.0], [36.8, 402.0], [36.9, 403.0], [37.0, 403.0], [37.1, 403.0], [37.2, 403.0], [37.3, 404.0], [37.4, 404.0], [37.5, 404.0], [37.6, 404.0], [37.7, 405.0], [37.8, 405.0], [37.9, 405.0], [38.0, 405.0], [38.1, 405.0], [38.2, 406.0], [38.3, 406.0], [38.4, 406.0], [38.5, 406.0], [38.6, 407.0], [38.7, 407.0], [38.8, 407.0], [38.9, 407.0], [39.0, 408.0], [39.1, 408.0], [39.2, 408.0], [39.3, 408.0], [39.4, 408.0], [39.5, 409.0], [39.6, 409.0], [39.7, 409.0], [39.8, 409.0], [39.9, 410.0], [40.0, 410.0], [40.1, 410.0], [40.2, 410.0], [40.3, 410.0], [40.4, 411.0], [40.5, 411.0], [40.6, 411.0], [40.7, 411.0], [40.8, 412.0], [40.9, 412.0], [41.0, 412.0], [41.1, 412.0], [41.2, 413.0], [41.3, 413.0], [41.4, 413.0], [41.5, 413.0], [41.6, 413.0], [41.7, 414.0], [41.8, 414.0], [41.9, 414.0], [42.0, 414.0], [42.1, 414.0], [42.2, 415.0], [42.3, 415.0], [42.4, 415.0], [42.5, 416.0], [42.6, 416.0], [42.7, 416.0], [42.8, 416.0], [42.9, 417.0], [43.0, 417.0], [43.1, 417.0], [43.2, 418.0], [43.3, 418.0], [43.4, 418.0], [43.5, 418.0], [43.6, 418.0], [43.7, 419.0], [43.8, 419.0], [43.9, 419.0], [44.0, 419.0], [44.1, 420.0], [44.2, 420.0], [44.3, 420.0], [44.4, 421.0], [44.5, 421.0], [44.6, 421.0], [44.7, 421.0], [44.8, 422.0], [44.9, 422.0], [45.0, 422.0], [45.1, 422.0], [45.2, 423.0], [45.3, 423.0], [45.4, 424.0], [45.5, 424.0], [45.6, 424.0], [45.7, 424.0], [45.8, 425.0], [45.9, 425.0], [46.0, 425.0], [46.1, 425.0], [46.2, 426.0], [46.3, 426.0], [46.4, 426.0], [46.5, 427.0], [46.6, 427.0], [46.7, 427.0], [46.8, 428.0], [46.9, 428.0], [47.0, 428.0], [47.1, 429.0], [47.2, 429.0], [47.3, 429.0], [47.4, 430.0], [47.5, 430.0], [47.6, 430.0], [47.7, 430.0], [47.8, 431.0], [47.9, 431.0], [48.0, 431.0], [48.1, 432.0], [48.2, 432.0], [48.3, 432.0], [48.4, 433.0], [48.5, 433.0], [48.6, 433.0], [48.7, 434.0], [48.8, 434.0], [48.9, 434.0], [49.0, 435.0], [49.1, 435.0], [49.2, 436.0], [49.3, 436.0], [49.4, 436.0], [49.5, 437.0], [49.6, 437.0], [49.7, 437.0], [49.8, 438.0], [49.9, 438.0], [50.0, 439.0], [50.1, 439.0], [50.2, 439.0], [50.3, 440.0], [50.4, 440.0], [50.5, 441.0], [50.6, 441.0], [50.7, 441.0], [50.8, 442.0], [50.9, 442.0], [51.0, 443.0], [51.1, 443.0], [51.2, 444.0], [51.3, 444.0], [51.4, 444.0], [51.5, 445.0], [51.6, 445.0], [51.7, 446.0], [51.8, 446.0], [51.9, 447.0], [52.0, 447.0], [52.1, 448.0], [52.2, 449.0], [52.3, 449.0], [52.4, 450.0], [52.5, 450.0], [52.6, 451.0], [52.7, 451.0], [52.8, 452.0], [52.9, 452.0], [53.0, 453.0], [53.1, 453.0], [53.2, 453.0], [53.3, 454.0], [53.4, 454.0], [53.5, 454.0], [53.6, 455.0], [53.7, 455.0], [53.8, 456.0], [53.9, 456.0], [54.0, 457.0], [54.1, 457.0], [54.2, 457.0], [54.3, 457.0], [54.4, 458.0], [54.5, 458.0], [54.6, 458.0], [54.7, 459.0], [54.8, 459.0], [54.9, 460.0], [55.0, 460.0], [55.1, 460.0], [55.2, 461.0], [55.3, 462.0], [55.4, 462.0], [55.5, 462.0], [55.6, 463.0], [55.7, 463.0], [55.8, 463.0], [55.9, 464.0], [56.0, 464.0], [56.1, 465.0], [56.2, 465.0], [56.3, 466.0], [56.4, 467.0], [56.5, 467.0], [56.6, 468.0], [56.7, 468.0], [56.8, 469.0], [56.9, 469.0], [57.0, 470.0], [57.1, 470.0], [57.2, 471.0], [57.3, 471.0], [57.4, 471.0], [57.5, 472.0], [57.6, 472.0], [57.7, 472.0], [57.8, 473.0], [57.9, 473.0], [58.0, 474.0], [58.1, 474.0], [58.2, 475.0], [58.3, 475.0], [58.4, 476.0], [58.5, 476.0], [58.6, 477.0], [58.7, 477.0], [58.8, 477.0], [58.9, 478.0], [59.0, 478.0], [59.1, 479.0], [59.2, 479.0], [59.3, 480.0], [59.4, 480.0], [59.5, 481.0], [59.6, 481.0], [59.7, 481.0], [59.8, 482.0], [59.9, 482.0], [60.0, 483.0], [60.1, 483.0], [60.2, 484.0], [60.3, 484.0], [60.4, 484.0], [60.5, 485.0], [60.6, 485.0], [60.7, 486.0], [60.8, 486.0], [60.9, 486.0], [61.0, 487.0], [61.1, 487.0], [61.2, 488.0], [61.3, 488.0], [61.4, 489.0], [61.5, 489.0], [61.6, 489.0], [61.7, 490.0], [61.8, 490.0], [61.9, 491.0], [62.0, 491.0], [62.1, 492.0], [62.2, 492.0], [62.3, 492.0], [62.4, 493.0], [62.5, 493.0], [62.6, 494.0], [62.7, 494.0], [62.8, 495.0], [62.9, 495.0], [63.0, 496.0], [63.1, 496.0], [63.2, 497.0], [63.3, 497.0], [63.4, 498.0], [63.5, 498.0], [63.6, 499.0], [63.7, 499.0], [63.8, 499.0], [63.9, 500.0], [64.0, 500.0], [64.1, 501.0], [64.2, 501.0], [64.3, 501.0], [64.4, 502.0], [64.5, 502.0], [64.6, 502.0], [64.7, 503.0], [64.8, 503.0], [64.9, 503.0], [65.0, 504.0], [65.1, 504.0], [65.2, 505.0], [65.3, 505.0], [65.4, 505.0], [65.5, 506.0], [65.6, 506.0], [65.7, 506.0], [65.8, 506.0], [65.9, 507.0], [66.0, 507.0], [66.1, 508.0], [66.2, 508.0], [66.3, 508.0], [66.4, 509.0], [66.5, 509.0], [66.6, 510.0], [66.7, 510.0], [66.8, 510.0], [66.9, 510.0], [67.0, 511.0], [67.1, 511.0], [67.2, 512.0], [67.3, 512.0], [67.4, 512.0], [67.5, 512.0], [67.6, 513.0], [67.7, 513.0], [67.8, 514.0], [67.9, 514.0], [68.0, 514.0], [68.1, 515.0], [68.2, 515.0], [68.3, 516.0], [68.4, 516.0], [68.5, 516.0], [68.6, 517.0], [68.7, 517.0], [68.8, 517.0], [68.9, 518.0], [69.0, 518.0], [69.1, 518.0], [69.2, 519.0], [69.3, 519.0], [69.4, 519.0], [69.5, 519.0], [69.6, 520.0], [69.7, 520.0], [69.8, 520.0], [69.9, 521.0], [70.0, 521.0], [70.1, 522.0], [70.2, 522.0], [70.3, 522.0], [70.4, 523.0], [70.5, 523.0], [70.6, 523.0], [70.7, 524.0], [70.8, 524.0], [70.9, 524.0], [71.0, 525.0], [71.1, 525.0], [71.2, 525.0], [71.3, 525.0], [71.4, 526.0], [71.5, 526.0], [71.6, 526.0], [71.7, 527.0], [71.8, 527.0], [71.9, 527.0], [72.0, 528.0], [72.1, 528.0], [72.2, 528.0], [72.3, 528.0], [72.4, 529.0], [72.5, 529.0], [72.6, 529.0], [72.7, 530.0], [72.8, 530.0], [72.9, 530.0], [73.0, 531.0], [73.1, 531.0], [73.2, 531.0], [73.3, 532.0], [73.4, 532.0], [73.5, 532.0], [73.6, 532.0], [73.7, 533.0], [73.8, 533.0], [73.9, 533.0], [74.0, 534.0], [74.1, 534.0], [74.2, 534.0], [74.3, 535.0], [74.4, 535.0], [74.5, 535.0], [74.6, 536.0], [74.7, 536.0], [74.8, 536.0], [74.9, 536.0], [75.0, 537.0], [75.1, 537.0], [75.2, 537.0], [75.3, 538.0], [75.4, 538.0], [75.5, 538.0], [75.6, 539.0], [75.7, 539.0], [75.8, 539.0], [75.9, 540.0], [76.0, 540.0], [76.1, 540.0], [76.2, 540.0], [76.3, 541.0], [76.4, 541.0], [76.5, 542.0], [76.6, 542.0], [76.7, 542.0], [76.8, 542.0], [76.9, 543.0], [77.0, 543.0], [77.1, 544.0], [77.2, 544.0], [77.3, 544.0], [77.4, 545.0], [77.5, 545.0], [77.6, 545.0], [77.7, 546.0], [77.8, 546.0], [77.9, 547.0], [78.0, 547.0], [78.1, 547.0], [78.2, 548.0], [78.3, 548.0], [78.4, 549.0], [78.5, 549.0], [78.6, 549.0], [78.7, 550.0], [78.8, 550.0], [78.9, 551.0], [79.0, 552.0], [79.1, 552.0], [79.2, 552.0], [79.3, 553.0], [79.4, 553.0], [79.5, 554.0], [79.6, 555.0], [79.7, 555.0], [79.8, 556.0], [79.9, 556.0], [80.0, 557.0], [80.1, 557.0], [80.2, 558.0], [80.3, 559.0], [80.4, 560.0], [80.5, 560.0], [80.6, 561.0], [80.7, 562.0], [80.8, 562.0], [80.9, 563.0], [81.0, 563.0], [81.1, 564.0], [81.2, 564.0], [81.3, 565.0], [81.4, 566.0], [81.5, 567.0], [81.6, 568.0], [81.7, 568.0], [81.8, 569.0], [81.9, 570.0], [82.0, 571.0], [82.1, 571.0], [82.2, 572.0], [82.3, 573.0], [82.4, 574.0], [82.5, 575.0], [82.6, 576.0], [82.7, 577.0], [82.8, 578.0], [82.9, 579.0], [83.0, 580.0], [83.1, 580.0], [83.2, 581.0], [83.3, 582.0], [83.4, 583.0], [83.5, 584.0], [83.6, 585.0], [83.7, 585.0], [83.8, 586.0], [83.9, 587.0], [84.0, 588.0], [84.1, 588.0], [84.2, 589.0], [84.3, 590.0], [84.4, 591.0], [84.5, 592.0], [84.6, 593.0], [84.7, 593.0], [84.8, 594.0], [84.9, 595.0], [85.0, 596.0], [85.1, 597.0], [85.2, 598.0], [85.3, 598.0], [85.4, 599.0], [85.5, 600.0], [85.6, 601.0], [85.7, 601.0], [85.8, 602.0], [85.9, 602.0], [86.0, 603.0], [86.1, 604.0], [86.2, 605.0], [86.3, 606.0], [86.4, 606.0], [86.5, 606.0], [86.6, 607.0], [86.7, 608.0], [86.8, 609.0], [86.9, 610.0], [87.0, 611.0], [87.1, 611.0], [87.2, 612.0], [87.3, 613.0], [87.4, 614.0], [87.5, 615.0], [87.6, 616.0], [87.7, 617.0], [87.8, 618.0], [87.9, 619.0], [88.0, 620.0], [88.1, 621.0], [88.2, 621.0], [88.3, 622.0], [88.4, 623.0], [88.5, 624.0], [88.6, 624.0], [88.7, 625.0], [88.8, 626.0], [88.9, 627.0], [89.0, 629.0], [89.1, 630.0], [89.2, 632.0], [89.3, 633.0], [89.4, 635.0], [89.5, 636.0], [89.6, 636.0], [89.7, 637.0], [89.8, 638.0], [89.9, 639.0], [90.0, 640.0], [90.1, 641.0], [90.2, 643.0], [90.3, 644.0], [90.4, 645.0], [90.5, 646.0], [90.6, 648.0], [90.7, 649.0], [90.8, 650.0], [90.9, 652.0], [91.0, 653.0], [91.1, 654.0], [91.2, 656.0], [91.3, 657.0], [91.4, 659.0], [91.5, 660.0], [91.6, 663.0], [91.7, 664.0], [91.8, 666.0], [91.9, 668.0], [92.0, 670.0], [92.1, 673.0], [92.2, 675.0], [92.3, 677.0], [92.4, 679.0], [92.5, 681.0], [92.6, 682.0], [92.7, 683.0], [92.8, 686.0], [92.9, 688.0], [93.0, 689.0], [93.1, 691.0], [93.2, 692.0], [93.3, 694.0], [93.4, 695.0], [93.5, 698.0], [93.6, 701.0], [93.7, 703.0], [93.8, 705.0], [93.9, 707.0], [94.0, 710.0], [94.1, 714.0], [94.2, 716.0], [94.3, 720.0], [94.4, 723.0], [94.5, 725.0], [94.6, 727.0], [94.7, 729.0], [94.8, 731.0], [94.9, 735.0], [95.0, 737.0], [95.1, 739.0], [95.2, 741.0], [95.3, 744.0], [95.4, 746.0], [95.5, 749.0], [95.6, 751.0], [95.7, 754.0], [95.8, 756.0], [95.9, 759.0], [96.0, 761.0], [96.1, 764.0], [96.2, 767.0], [96.3, 770.0], [96.4, 775.0], [96.5, 777.0], [96.6, 779.0], [96.7, 782.0], [96.8, 784.0], [96.9, 789.0], [97.0, 793.0], [97.1, 799.0], [97.2, 803.0], [97.3, 807.0], [97.4, 810.0], [97.5, 815.0], [97.6, 820.0], [97.7, 826.0], [97.8, 829.0], [97.9, 835.0], [98.0, 840.0], [98.1, 846.0], [98.2, 852.0], [98.3, 855.0], [98.4, 858.0], [98.5, 862.0], [98.6, 867.0], [98.7, 872.0], [98.8, 876.0], [98.9, 879.0], [99.0, 883.0], [99.1, 889.0], [99.2, 892.0], [99.3, 897.0], [99.4, 902.0], [99.5, 907.0], [99.6, 913.0], [99.7, 921.0], [99.8, 938.0], [99.9, 961.0], [100.0, 1298.0]], "isOverall": false, "label": "track", "isController": false}], "supportsControllersDiscrimination": true, "maxX": 100.0, "title": "Response Time Percentiles"}},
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
        data: {"result": {"minY": 2.0, "minX": 0.0, "maxY": 3819.0, "series": [{"data": [[0.0, 106.0], [600.0, 998.0], [700.0, 438.0], [200.0, 225.0], [800.0, 274.0], [900.0, 70.0], [1000.0, 7.0], [1100.0, 2.0], [300.0, 3819.0], [1200.0, 3.0], [400.0, 3495.0], [100.0, 211.0], [500.0, 2654.0]], "isOverall": false, "label": "track", "isController": false}], "supportsControllersDiscrimination": true, "granularity": 100, "maxX": 1200.0, "title": "Response Time Distribution"}},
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
        data: {"result": {"minY": 4417.0, "minX": 0.0, "ticks": [[0, "Requests having \nresponse time <= 500ms"], [1, "Requests having \nresponse time > 500ms and <= 1,500ms"], [2, "Requests having \nresponse time > 1,500ms"], [3, "Requests in error"]], "maxY": 7885.0, "series": [{"data": [[0.0, 7885.0]], "color": "#9ACD32", "isOverall": false, "label": "Requests having \nresponse time <= 500ms", "isController": false}, {"data": [[1.0, 4417.0]], "color": "yellow", "isOverall": false, "label": "Requests having \nresponse time > 500ms and <= 1,500ms", "isController": false}, {"data": [], "color": "orange", "isOverall": false, "label": "Requests having \nresponse time > 1,500ms", "isController": false}, {"data": [], "color": "#FF6347", "isOverall": false, "label": "Requests in error", "isController": false}], "supportsControllersDiscrimination": false, "maxX": 1.0, "title": "Synthetic Response Times Distribution"}},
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
        data: {"result": {"minY": 42.4772542648253, "minX": 1.79685852E12, "maxY": 50.0, "series": [{"data": [[1.79685864E12, 49.677291886196], [1.79685852E12, 42.4772542648253], [1.79685858E12, 50.0]], "isOverall": false, "label": "load", "isController": false}], "supportsControllersDiscrimination": false, "granularity": 60000, "maxX": 1.79685864E12, "title": "Active Threads Over Time"}},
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
        data: {"result": {"minY": 79.81818181818181, "minX": 1.0, "maxY": 571.8333333333331, "series": [{"data": [[2.0, 387.0], [3.0, 355.0], [4.0, 357.0], [5.0, 362.0], [6.0, 368.0], [7.0, 401.0], [8.0, 133.41666666666669], [9.0, 79.81818181818181], [10.0, 226.4666666666667], [11.0, 95.85185185185185], [12.0, 92.72727272727272], [13.0, 164.42857142857142], [14.0, 157.07692307692307], [15.0, 116.37037037037035], [16.0, 136.28], [17.0, 144.34615384615384], [18.0, 135.82142857142856], [19.0, 175.38461538461542], [20.0, 256.6666666666667], [21.0, 171.28], [22.0, 171.5483870967742], [23.0, 180.87500000000003], [24.0, 266.6923076923077], [25.0, 322.0], [26.0, 331.1333333333333], [27.0, 302.65217391304344], [28.0, 218.66666666666666], [29.0, 285.07142857142856], [30.0, 314.6363636363637], [31.0, 281.0], [32.0, 366.2857142857143], [33.0, 489.6], [34.0, 374.16666666666663], [35.0, 293.7307692307692], [36.0, 255.17857142857144], [37.0, 271.96551724137925], [38.0, 294.2777777777778], [39.0, 415.57142857142856], [40.0, 444.70370370370364], [41.0, 322.17391304347825], [42.0, 350.551724137931], [43.0, 330.1818181818182], [44.0, 340.5652173913043], [45.0, 443.0], [46.0, 546.7058823529412], [47.0, 571.8333333333331], [48.0, 423.88000000000005], [49.0, 408.99999999999994], [50.0, 482.9200526546741], [1.0, 400.0]], "isOverall": false, "label": "track", "isController": false}, {"data": [[48.39489513900161, 467.41375386116266]], "isOverall": false, "label": "track-Aggregated", "isController": false}], "supportsControllersDiscrimination": true, "maxX": 50.0, "title": "Time VS Threads"}},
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
        data : {"result": {"minY": 7180.833333333333, "minX": 1.79685852E12, "maxY": 824880.4666666667, "series": [{"data": [[1.79685864E12, 518071.55], [1.79685852E12, 336008.73333333334], [1.79685858E12, 824880.4666666667]], "isOverall": false, "label": "Bytes received per second", "isController": false}, {"data": [[1.79685864E12, 11071.666666666666], [1.79685852E12, 7180.833333333333], [1.79685858E12, 17628.333333333332]], "isOverall": false, "label": "Bytes sent per second", "isController": false}], "supportsControllersDiscrimination": false, "granularity": 60000, "maxX": 1.79685864E12, "title": "Bytes Throughput Over Time"}},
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
        data: {"result": {"minY": 409.25873273761124, "minX": 1.79685852E12, "maxY": 495.2854070152228, "series": [{"data": [[1.79685864E12, 460.7544783983142], [1.79685852E12, 409.25873273761124], [1.79685858E12, 495.2854070152228]], "isOverall": false, "label": "track", "isController": false}], "supportsControllersDiscrimination": true, "granularity": 60000, "maxX": 1.79685864E12, "title": "Response Time Over Time"}},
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
        data: {"result": {"minY": 409.2059301380994, "minX": 1.79685852E12, "maxY": 495.2670416942412, "series": [{"data": [[1.79685864E12, 460.74288724973695], [1.79685852E12, 409.2059301380994], [1.79685858E12, 495.2670416942412]], "isOverall": false, "label": "track", "isController": false}], "supportsControllersDiscrimination": true, "granularity": 60000, "maxX": 1.79685864E12, "title": "Latencies Over Time"}},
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
        data: {"result": {"minY": 0.0, "minX": 1.79685852E12, "maxY": 4.811129163281892, "series": [{"data": [[1.79685864E12, 0.0], [1.79685852E12, 4.811129163281892], [1.79685858E12, 2.704996690933153]], "isOverall": false, "label": "track", "isController": false}], "supportsControllersDiscrimination": true, "granularity": 60000, "maxX": 1.79685864E12, "title": "Connect Time Over Time"}},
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
        data: {"result": {"minY": 20.0, "minX": 1.79685852E12, "maxY": 1298.0, "series": [{"data": [[1.79685864E12, 894.0], [1.79685852E12, 1011.0], [1.79685858E12, 1298.0]], "isOverall": false, "label": "Max", "isController": false}, {"data": [[1.79685864E12, 615.0], [1.79685852E12, 607.7000000000003], [1.79685858E12, 671.0]], "isOverall": false, "label": "90th percentile", "isController": false}, {"data": [[1.79685864E12, 784.0], [1.79685852E12, 876.3699999999999], [1.79685858E12, 906.0]], "isOverall": false, "label": "99th percentile", "isController": false}, {"data": [[1.79685864E12, 690.0], [1.79685852E12, 706.0], [1.79685858E12, 774.0]], "isOverall": false, "label": "95th percentile", "isController": false}, {"data": [[1.79685864E12, 300.0], [1.79685852E12, 20.0], [1.79685858E12, 284.0]], "isOverall": false, "label": "Min", "isController": false}, {"data": [[1.79685864E12, 430.5], [1.79685852E12, 394.0], [1.79685858E12, 463.0]], "isOverall": false, "label": "Median", "isController": false}], "supportsControllersDiscrimination": false, "granularity": 60000, "maxX": 1.79685864E12, "title": "Response Time Percentiles Over Time (successful requests only)"}},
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
    data: {"result": {"minY": 267.0, "minX": 3.0, "maxY": 861.0, "series": [{"data": [[3.0, 468.0], [52.0, 809.5], [55.0, 726.0], [56.0, 861.0], [58.0, 860.5], [63.0, 719.5], [62.0, 728.0], [67.0, 723.0], [69.0, 471.0], [68.0, 581.5], [72.0, 438.5], [73.0, 782.0], [77.0, 693.0], [79.0, 512.0], [82.0, 525.0], [80.0, 682.5], [83.0, 523.0], [87.0, 432.5], [85.0, 569.0], [84.0, 597.0], [88.0, 273.5], [91.0, 570.0], [90.0, 570.0], [94.0, 441.5], [93.0, 557.0], [98.0, 421.5], [96.0, 500.5], [101.0, 428.5], [100.0, 457.5], [102.0, 437.5], [106.0, 404.0], [104.0, 465.5], [107.0, 430.0], [105.0, 454.0], [110.0, 427.5], [109.0, 512.0], [111.0, 417.0], [108.0, 516.0], [113.0, 331.5], [114.0, 404.5], [112.0, 433.0], [115.0, 408.0], [117.0, 421.0], [119.0, 385.0], [116.0, 393.0], [118.0, 410.0], [122.0, 267.0], [120.0, 402.0], [123.0, 402.5], [121.0, 379.0], [126.0, 389.5], [125.0, 392.0], [124.0, 402.5], [127.0, 421.0], [128.0, 383.0], [135.0, 377.0], [130.0, 379.0], [131.0, 364.0], [129.0, 373.0]], "isOverall": false, "label": "Successes", "isController": false}], "supportsControllersDiscrimination": false, "granularity": 1000, "maxX": 135.0, "title": "Response Time Vs Request"}},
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
    data: {"result": {"minY": 267.0, "minX": 3.0, "maxY": 860.5, "series": [{"data": [[3.0, 460.0], [52.0, 809.5], [55.0, 726.0], [56.0, 860.5], [58.0, 860.5], [63.0, 719.5], [62.0, 728.0], [67.0, 723.0], [69.0, 471.0], [68.0, 581.5], [72.0, 438.5], [73.0, 782.0], [77.0, 693.0], [79.0, 512.0], [82.0, 525.0], [80.0, 682.5], [83.0, 523.0], [87.0, 432.5], [85.0, 569.0], [84.0, 597.0], [88.0, 273.0], [91.0, 570.0], [90.0, 570.0], [94.0, 441.5], [93.0, 557.0], [98.0, 421.5], [96.0, 500.5], [101.0, 428.0], [100.0, 457.5], [102.0, 437.5], [106.0, 404.0], [104.0, 465.5], [107.0, 430.0], [105.0, 454.0], [110.0, 427.5], [109.0, 512.0], [111.0, 417.0], [108.0, 516.0], [113.0, 331.5], [114.0, 404.5], [112.0, 433.0], [115.0, 408.0], [117.0, 421.0], [119.0, 385.0], [116.0, 393.0], [118.0, 410.0], [122.0, 267.0], [120.0, 402.0], [123.0, 402.5], [121.0, 379.0], [126.0, 389.5], [125.0, 392.0], [124.0, 402.5], [127.0, 421.0], [128.0, 383.0], [135.0, 377.0], [130.0, 379.0], [131.0, 364.0], [129.0, 373.0]], "isOverall": false, "label": "Successes", "isController": false}], "supportsControllersDiscrimination": false, "granularity": 1000, "maxX": 135.0, "title": "Latencies Vs Request"}},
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
        data: {"result": {"minY": 41.86666666666667, "minX": 1.79685852E12, "maxY": 100.73333333333333, "series": [{"data": [[1.79685864E12, 62.43333333333333], [1.79685852E12, 41.86666666666667], [1.79685858E12, 100.73333333333333]], "isOverall": false, "label": "hitsPerSecond", "isController": false}], "supportsControllersDiscrimination": false, "granularity": 60000, "maxX": 1.79685864E12, "title": "Hits Per Second"}},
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
        data: {"result": {"minY": 41.03333333333333, "minX": 1.79685852E12, "maxY": 100.73333333333333, "series": [{"data": [[1.79685864E12, 63.266666666666666], [1.79685852E12, 41.03333333333333], [1.79685858E12, 100.73333333333333]], "isOverall": false, "label": "200", "isController": false}], "supportsControllersDiscrimination": false, "granularity": 60000, "maxX": 1.79685864E12, "title": "Codes Per Second"}},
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
        data: {"result": {"minY": 41.03333333333333, "minX": 1.79685852E12, "maxY": 100.73333333333333, "series": [{"data": [[1.79685864E12, 63.266666666666666], [1.79685852E12, 41.03333333333333], [1.79685858E12, 100.73333333333333]], "isOverall": false, "label": "track-success", "isController": false}], "supportsControllersDiscrimination": true, "granularity": 60000, "maxX": 1.79685864E12, "title": "Transactions Per Second"}},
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
        data: {"result": {"minY": 41.03333333333333, "minX": 1.79685852E12, "maxY": 100.73333333333333, "series": [{"data": [[1.79685864E12, 63.266666666666666], [1.79685852E12, 41.03333333333333], [1.79685858E12, 100.73333333333333]], "isOverall": false, "label": "Transaction-success", "isController": false}, {"data": [], "isOverall": false, "label": "Transaction-failure", "isController": false}], "supportsControllersDiscrimination": true, "granularity": 60000, "maxX": 1.79685864E12, "title": "Total Transactions Per Second"}},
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

