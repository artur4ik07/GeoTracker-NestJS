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
        data: {"result": {"minY": 35.0, "minX": 0.0, "maxY": 1049.0, "series": [{"data": [[0.0, 35.0], [0.1, 55.0], [0.2, 68.0], [0.3, 77.0], [0.4, 85.0], [0.5, 95.0], [0.6, 102.0], [0.7, 109.0], [0.8, 115.0], [0.9, 120.0], [1.0, 126.0], [1.1, 134.0], [1.2, 142.0], [1.3, 146.0], [1.4, 157.0], [1.5, 167.0], [1.6, 177.0], [1.7, 180.0], [1.8, 185.0], [1.9, 193.0], [2.0, 199.0], [2.1, 216.0], [2.2, 238.0], [2.3, 247.0], [2.4, 260.0], [2.5, 271.0], [2.6, 282.0], [2.7, 285.0], [2.8, 287.0], [2.9, 289.0], [3.0, 292.0], [3.1, 293.0], [3.2, 294.0], [3.3, 295.0], [3.4, 296.0], [3.5, 297.0], [3.6, 298.0], [3.7, 298.0], [3.8, 299.0], [3.9, 300.0], [4.0, 301.0], [4.1, 301.0], [4.2, 302.0], [4.3, 303.0], [4.4, 304.0], [4.5, 305.0], [4.6, 306.0], [4.7, 307.0], [4.8, 308.0], [4.9, 309.0], [5.0, 309.0], [5.1, 310.0], [5.2, 310.0], [5.3, 310.0], [5.4, 311.0], [5.5, 312.0], [5.6, 313.0], [5.7, 314.0], [5.8, 314.0], [5.9, 315.0], [6.0, 316.0], [6.1, 317.0], [6.2, 317.0], [6.3, 318.0], [6.4, 318.0], [6.5, 319.0], [6.6, 320.0], [6.7, 321.0], [6.8, 321.0], [6.9, 322.0], [7.0, 322.0], [7.1, 323.0], [7.2, 324.0], [7.3, 325.0], [7.4, 325.0], [7.5, 326.0], [7.6, 326.0], [7.7, 327.0], [7.8, 327.0], [7.9, 328.0], [8.0, 328.0], [8.1, 329.0], [8.2, 329.0], [8.3, 330.0], [8.4, 331.0], [8.5, 331.0], [8.6, 331.0], [8.7, 332.0], [8.8, 332.0], [8.9, 333.0], [9.0, 334.0], [9.1, 334.0], [9.2, 335.0], [9.3, 336.0], [9.4, 336.0], [9.5, 337.0], [9.6, 337.0], [9.7, 338.0], [9.8, 338.0], [9.9, 339.0], [10.0, 339.0], [10.1, 339.0], [10.2, 340.0], [10.3, 340.0], [10.4, 340.0], [10.5, 341.0], [10.6, 341.0], [10.7, 341.0], [10.8, 342.0], [10.9, 342.0], [11.0, 342.0], [11.1, 343.0], [11.2, 343.0], [11.3, 343.0], [11.4, 343.0], [11.5, 344.0], [11.6, 344.0], [11.7, 344.0], [11.8, 344.0], [11.9, 345.0], [12.0, 345.0], [12.1, 345.0], [12.2, 345.0], [12.3, 346.0], [12.4, 346.0], [12.5, 346.0], [12.6, 346.0], [12.7, 347.0], [12.8, 347.0], [12.9, 347.0], [13.0, 347.0], [13.1, 348.0], [13.2, 348.0], [13.3, 348.0], [13.4, 348.0], [13.5, 349.0], [13.6, 349.0], [13.7, 349.0], [13.8, 350.0], [13.9, 350.0], [14.0, 350.0], [14.1, 350.0], [14.2, 351.0], [14.3, 351.0], [14.4, 351.0], [14.5, 351.0], [14.6, 351.0], [14.7, 352.0], [14.8, 352.0], [14.9, 352.0], [15.0, 352.0], [15.1, 352.0], [15.2, 353.0], [15.3, 353.0], [15.4, 353.0], [15.5, 353.0], [15.6, 354.0], [15.7, 354.0], [15.8, 354.0], [15.9, 354.0], [16.0, 355.0], [16.1, 355.0], [16.2, 355.0], [16.3, 356.0], [16.4, 356.0], [16.5, 356.0], [16.6, 356.0], [16.7, 357.0], [16.8, 357.0], [16.9, 357.0], [17.0, 357.0], [17.1, 358.0], [17.2, 358.0], [17.3, 358.0], [17.4, 359.0], [17.5, 359.0], [17.6, 359.0], [17.7, 360.0], [17.8, 360.0], [17.9, 360.0], [18.0, 360.0], [18.1, 361.0], [18.2, 361.0], [18.3, 361.0], [18.4, 361.0], [18.5, 362.0], [18.6, 362.0], [18.7, 362.0], [18.8, 362.0], [18.9, 362.0], [19.0, 363.0], [19.1, 363.0], [19.2, 363.0], [19.3, 363.0], [19.4, 364.0], [19.5, 364.0], [19.6, 364.0], [19.7, 364.0], [19.8, 364.0], [19.9, 365.0], [20.0, 365.0], [20.1, 365.0], [20.2, 366.0], [20.3, 366.0], [20.4, 366.0], [20.5, 367.0], [20.6, 367.0], [20.7, 367.0], [20.8, 367.0], [20.9, 368.0], [21.0, 368.0], [21.1, 368.0], [21.2, 368.0], [21.3, 368.0], [21.4, 369.0], [21.5, 369.0], [21.6, 369.0], [21.7, 369.0], [21.8, 370.0], [21.9, 370.0], [22.0, 370.0], [22.1, 370.0], [22.2, 371.0], [22.3, 371.0], [22.4, 371.0], [22.5, 371.0], [22.6, 371.0], [22.7, 372.0], [22.8, 372.0], [22.9, 372.0], [23.0, 372.0], [23.1, 373.0], [23.2, 373.0], [23.3, 373.0], [23.4, 373.0], [23.5, 373.0], [23.6, 374.0], [23.7, 374.0], [23.8, 374.0], [23.9, 374.0], [24.0, 374.0], [24.1, 375.0], [24.2, 375.0], [24.3, 375.0], [24.4, 375.0], [24.5, 376.0], [24.6, 376.0], [24.7, 376.0], [24.8, 376.0], [24.9, 376.0], [25.0, 376.0], [25.1, 377.0], [25.2, 377.0], [25.3, 377.0], [25.4, 377.0], [25.5, 378.0], [25.6, 378.0], [25.7, 378.0], [25.8, 378.0], [25.9, 379.0], [26.0, 379.0], [26.1, 379.0], [26.2, 379.0], [26.3, 379.0], [26.4, 380.0], [26.5, 380.0], [26.6, 380.0], [26.7, 380.0], [26.8, 381.0], [26.9, 381.0], [27.0, 381.0], [27.1, 381.0], [27.2, 382.0], [27.3, 382.0], [27.4, 382.0], [27.5, 382.0], [27.6, 382.0], [27.7, 382.0], [27.8, 383.0], [27.9, 383.0], [28.0, 383.0], [28.1, 383.0], [28.2, 384.0], [28.3, 384.0], [28.4, 384.0], [28.5, 384.0], [28.6, 385.0], [28.7, 385.0], [28.8, 385.0], [28.9, 385.0], [29.0, 385.0], [29.1, 386.0], [29.2, 386.0], [29.3, 386.0], [29.4, 386.0], [29.5, 387.0], [29.6, 387.0], [29.7, 387.0], [29.8, 387.0], [29.9, 388.0], [30.0, 388.0], [30.1, 388.0], [30.2, 389.0], [30.3, 389.0], [30.4, 389.0], [30.5, 389.0], [30.6, 389.0], [30.7, 390.0], [30.8, 390.0], [30.9, 390.0], [31.0, 390.0], [31.1, 390.0], [31.2, 391.0], [31.3, 391.0], [31.4, 391.0], [31.5, 391.0], [31.6, 391.0], [31.7, 392.0], [31.8, 392.0], [31.9, 392.0], [32.0, 392.0], [32.1, 392.0], [32.2, 392.0], [32.3, 393.0], [32.4, 393.0], [32.5, 393.0], [32.6, 393.0], [32.7, 393.0], [32.8, 393.0], [32.9, 394.0], [33.0, 394.0], [33.1, 394.0], [33.2, 394.0], [33.3, 394.0], [33.4, 395.0], [33.5, 395.0], [33.6, 395.0], [33.7, 395.0], [33.8, 395.0], [33.9, 395.0], [34.0, 396.0], [34.1, 396.0], [34.2, 396.0], [34.3, 396.0], [34.4, 396.0], [34.5, 397.0], [34.6, 397.0], [34.7, 397.0], [34.8, 397.0], [34.9, 398.0], [35.0, 398.0], [35.1, 398.0], [35.2, 398.0], [35.3, 398.0], [35.4, 399.0], [35.5, 399.0], [35.6, 399.0], [35.7, 399.0], [35.8, 399.0], [35.9, 399.0], [36.0, 400.0], [36.1, 400.0], [36.2, 400.0], [36.3, 400.0], [36.4, 400.0], [36.5, 401.0], [36.6, 401.0], [36.7, 401.0], [36.8, 401.0], [36.9, 402.0], [37.0, 402.0], [37.1, 402.0], [37.2, 403.0], [37.3, 403.0], [37.4, 403.0], [37.5, 403.0], [37.6, 403.0], [37.7, 404.0], [37.8, 404.0], [37.9, 404.0], [38.0, 404.0], [38.1, 404.0], [38.2, 405.0], [38.3, 405.0], [38.4, 405.0], [38.5, 405.0], [38.6, 405.0], [38.7, 406.0], [38.8, 406.0], [38.9, 406.0], [39.0, 406.0], [39.1, 407.0], [39.2, 407.0], [39.3, 407.0], [39.4, 407.0], [39.5, 408.0], [39.6, 408.0], [39.7, 408.0], [39.8, 408.0], [39.9, 409.0], [40.0, 409.0], [40.1, 409.0], [40.2, 409.0], [40.3, 409.0], [40.4, 410.0], [40.5, 410.0], [40.6, 410.0], [40.7, 410.0], [40.8, 411.0], [40.9, 411.0], [41.0, 411.0], [41.1, 412.0], [41.2, 412.0], [41.3, 412.0], [41.4, 412.0], [41.5, 413.0], [41.6, 413.0], [41.7, 413.0], [41.8, 413.0], [41.9, 414.0], [42.0, 414.0], [42.1, 414.0], [42.2, 414.0], [42.3, 415.0], [42.4, 415.0], [42.5, 415.0], [42.6, 415.0], [42.7, 415.0], [42.8, 416.0], [42.9, 416.0], [43.0, 416.0], [43.1, 417.0], [43.2, 417.0], [43.3, 417.0], [43.4, 417.0], [43.5, 418.0], [43.6, 418.0], [43.7, 418.0], [43.8, 418.0], [43.9, 419.0], [44.0, 419.0], [44.1, 419.0], [44.2, 420.0], [44.3, 420.0], [44.4, 420.0], [44.5, 420.0], [44.6, 421.0], [44.7, 421.0], [44.8, 421.0], [44.9, 421.0], [45.0, 422.0], [45.1, 422.0], [45.2, 423.0], [45.3, 423.0], [45.4, 423.0], [45.5, 424.0], [45.6, 424.0], [45.7, 424.0], [45.8, 424.0], [45.9, 425.0], [46.0, 425.0], [46.1, 425.0], [46.2, 426.0], [46.3, 426.0], [46.4, 426.0], [46.5, 426.0], [46.6, 427.0], [46.7, 427.0], [46.8, 428.0], [46.9, 428.0], [47.0, 429.0], [47.1, 429.0], [47.2, 429.0], [47.3, 430.0], [47.4, 430.0], [47.5, 430.0], [47.6, 431.0], [47.7, 431.0], [47.8, 431.0], [47.9, 431.0], [48.0, 432.0], [48.1, 432.0], [48.2, 433.0], [48.3, 433.0], [48.4, 433.0], [48.5, 434.0], [48.6, 434.0], [48.7, 435.0], [48.8, 435.0], [48.9, 435.0], [49.0, 436.0], [49.1, 436.0], [49.2, 436.0], [49.3, 437.0], [49.4, 437.0], [49.5, 437.0], [49.6, 438.0], [49.7, 438.0], [49.8, 438.0], [49.9, 439.0], [50.0, 439.0], [50.1, 440.0], [50.2, 440.0], [50.3, 440.0], [50.4, 440.0], [50.5, 441.0], [50.6, 441.0], [50.7, 442.0], [50.8, 442.0], [50.9, 442.0], [51.0, 442.0], [51.1, 443.0], [51.2, 443.0], [51.3, 444.0], [51.4, 444.0], [51.5, 444.0], [51.6, 445.0], [51.7, 445.0], [51.8, 445.0], [51.9, 445.0], [52.0, 446.0], [52.1, 446.0], [52.2, 446.0], [52.3, 447.0], [52.4, 447.0], [52.5, 447.0], [52.6, 448.0], [52.7, 448.0], [52.8, 448.0], [52.9, 449.0], [53.0, 449.0], [53.1, 449.0], [53.2, 450.0], [53.3, 450.0], [53.4, 450.0], [53.5, 451.0], [53.6, 451.0], [53.7, 451.0], [53.8, 451.0], [53.9, 452.0], [54.0, 452.0], [54.1, 452.0], [54.2, 453.0], [54.3, 453.0], [54.4, 454.0], [54.5, 454.0], [54.6, 454.0], [54.7, 455.0], [54.8, 455.0], [54.9, 455.0], [55.0, 456.0], [55.1, 456.0], [55.2, 456.0], [55.3, 457.0], [55.4, 457.0], [55.5, 457.0], [55.6, 458.0], [55.7, 458.0], [55.8, 459.0], [55.9, 459.0], [56.0, 459.0], [56.1, 460.0], [56.2, 460.0], [56.3, 460.0], [56.4, 461.0], [56.5, 461.0], [56.6, 462.0], [56.7, 462.0], [56.8, 463.0], [56.9, 463.0], [57.0, 464.0], [57.1, 464.0], [57.2, 465.0], [57.3, 465.0], [57.4, 466.0], [57.5, 466.0], [57.6, 466.0], [57.7, 467.0], [57.8, 467.0], [57.9, 468.0], [58.0, 468.0], [58.1, 469.0], [58.2, 469.0], [58.3, 469.0], [58.4, 470.0], [58.5, 470.0], [58.6, 470.0], [58.7, 471.0], [58.8, 471.0], [58.9, 472.0], [59.0, 472.0], [59.1, 472.0], [59.2, 473.0], [59.3, 473.0], [59.4, 474.0], [59.5, 474.0], [59.6, 475.0], [59.7, 475.0], [59.8, 476.0], [59.9, 476.0], [60.0, 477.0], [60.1, 477.0], [60.2, 478.0], [60.3, 478.0], [60.4, 478.0], [60.5, 479.0], [60.6, 479.0], [60.7, 480.0], [60.8, 481.0], [60.9, 481.0], [61.0, 482.0], [61.1, 482.0], [61.2, 482.0], [61.3, 483.0], [61.4, 483.0], [61.5, 484.0], [61.6, 484.0], [61.7, 485.0], [61.8, 485.0], [61.9, 485.0], [62.0, 486.0], [62.1, 486.0], [62.2, 486.0], [62.3, 487.0], [62.4, 487.0], [62.5, 488.0], [62.6, 488.0], [62.7, 488.0], [62.8, 488.0], [62.9, 489.0], [63.0, 489.0], [63.1, 490.0], [63.2, 490.0], [63.3, 491.0], [63.4, 492.0], [63.5, 492.0], [63.6, 493.0], [63.7, 493.0], [63.8, 493.0], [63.9, 494.0], [64.0, 494.0], [64.1, 495.0], [64.2, 495.0], [64.3, 495.0], [64.4, 496.0], [64.5, 496.0], [64.6, 496.0], [64.7, 497.0], [64.8, 497.0], [64.9, 497.0], [65.0, 498.0], [65.1, 498.0], [65.2, 498.0], [65.3, 499.0], [65.4, 499.0], [65.5, 499.0], [65.6, 499.0], [65.7, 500.0], [65.8, 500.0], [65.9, 500.0], [66.0, 501.0], [66.1, 501.0], [66.2, 501.0], [66.3, 501.0], [66.4, 502.0], [66.5, 502.0], [66.6, 502.0], [66.7, 502.0], [66.8, 503.0], [66.9, 503.0], [67.0, 503.0], [67.1, 504.0], [67.2, 504.0], [67.3, 504.0], [67.4, 505.0], [67.5, 505.0], [67.6, 505.0], [67.7, 506.0], [67.8, 506.0], [67.9, 506.0], [68.0, 506.0], [68.1, 507.0], [68.2, 507.0], [68.3, 507.0], [68.4, 508.0], [68.5, 508.0], [68.6, 508.0], [68.7, 509.0], [68.8, 509.0], [68.9, 509.0], [69.0, 510.0], [69.1, 510.0], [69.2, 510.0], [69.3, 511.0], [69.4, 511.0], [69.5, 511.0], [69.6, 512.0], [69.7, 512.0], [69.8, 512.0], [69.9, 513.0], [70.0, 513.0], [70.1, 513.0], [70.2, 514.0], [70.3, 514.0], [70.4, 514.0], [70.5, 515.0], [70.6, 515.0], [70.7, 515.0], [70.8, 516.0], [70.9, 516.0], [71.0, 517.0], [71.1, 517.0], [71.2, 517.0], [71.3, 518.0], [71.4, 518.0], [71.5, 518.0], [71.6, 519.0], [71.7, 519.0], [71.8, 519.0], [71.9, 520.0], [72.0, 520.0], [72.1, 520.0], [72.2, 521.0], [72.3, 521.0], [72.4, 521.0], [72.5, 522.0], [72.6, 522.0], [72.7, 522.0], [72.8, 522.0], [72.9, 523.0], [73.0, 523.0], [73.1, 524.0], [73.2, 524.0], [73.3, 524.0], [73.4, 525.0], [73.5, 525.0], [73.6, 526.0], [73.7, 526.0], [73.8, 527.0], [73.9, 527.0], [74.0, 527.0], [74.1, 528.0], [74.2, 528.0], [74.3, 529.0], [74.4, 529.0], [74.5, 529.0], [74.6, 529.0], [74.7, 530.0], [74.8, 530.0], [74.9, 531.0], [75.0, 531.0], [75.1, 532.0], [75.2, 532.0], [75.3, 533.0], [75.4, 533.0], [75.5, 533.0], [75.6, 534.0], [75.7, 534.0], [75.8, 535.0], [75.9, 535.0], [76.0, 535.0], [76.1, 536.0], [76.2, 536.0], [76.3, 536.0], [76.4, 537.0], [76.5, 537.0], [76.6, 538.0], [76.7, 538.0], [76.8, 538.0], [76.9, 539.0], [77.0, 539.0], [77.1, 540.0], [77.2, 540.0], [77.3, 540.0], [77.4, 541.0], [77.5, 541.0], [77.6, 542.0], [77.7, 542.0], [77.8, 543.0], [77.9, 543.0], [78.0, 544.0], [78.1, 544.0], [78.2, 544.0], [78.3, 545.0], [78.4, 545.0], [78.5, 545.0], [78.6, 546.0], [78.7, 546.0], [78.8, 546.0], [78.9, 547.0], [79.0, 547.0], [79.1, 548.0], [79.2, 548.0], [79.3, 548.0], [79.4, 549.0], [79.5, 550.0], [79.6, 550.0], [79.7, 550.0], [79.8, 551.0], [79.9, 551.0], [80.0, 552.0], [80.1, 552.0], [80.2, 553.0], [80.3, 553.0], [80.4, 554.0], [80.5, 554.0], [80.6, 554.0], [80.7, 555.0], [80.8, 555.0], [80.9, 556.0], [81.0, 556.0], [81.1, 557.0], [81.2, 557.0], [81.3, 558.0], [81.4, 559.0], [81.5, 559.0], [81.6, 560.0], [81.7, 560.0], [81.8, 561.0], [81.9, 561.0], [82.0, 562.0], [82.1, 562.0], [82.2, 563.0], [82.3, 563.0], [82.4, 564.0], [82.5, 564.0], [82.6, 565.0], [82.7, 565.0], [82.8, 566.0], [82.9, 566.0], [83.0, 567.0], [83.1, 567.0], [83.2, 568.0], [83.3, 568.0], [83.4, 569.0], [83.5, 570.0], [83.6, 570.0], [83.7, 570.0], [83.8, 571.0], [83.9, 572.0], [84.0, 573.0], [84.1, 573.0], [84.2, 574.0], [84.3, 574.0], [84.4, 575.0], [84.5, 576.0], [84.6, 577.0], [84.7, 577.0], [84.8, 578.0], [84.9, 579.0], [85.0, 579.0], [85.1, 580.0], [85.2, 581.0], [85.3, 582.0], [85.4, 583.0], [85.5, 583.0], [85.6, 584.0], [85.7, 585.0], [85.8, 586.0], [85.9, 587.0], [86.0, 588.0], [86.1, 589.0], [86.2, 590.0], [86.3, 591.0], [86.4, 592.0], [86.5, 593.0], [86.6, 593.0], [86.7, 594.0], [86.8, 595.0], [86.9, 595.0], [87.0, 596.0], [87.1, 597.0], [87.2, 597.0], [87.3, 598.0], [87.4, 599.0], [87.5, 599.0], [87.6, 600.0], [87.7, 600.0], [87.8, 601.0], [87.9, 601.0], [88.0, 602.0], [88.1, 603.0], [88.2, 603.0], [88.3, 604.0], [88.4, 604.0], [88.5, 605.0], [88.6, 606.0], [88.7, 607.0], [88.8, 607.0], [88.9, 608.0], [89.0, 609.0], [89.1, 610.0], [89.2, 610.0], [89.3, 611.0], [89.4, 612.0], [89.5, 613.0], [89.6, 614.0], [89.7, 615.0], [89.8, 615.0], [89.9, 616.0], [90.0, 617.0], [90.1, 618.0], [90.2, 619.0], [90.3, 620.0], [90.4, 621.0], [90.5, 621.0], [90.6, 622.0], [90.7, 623.0], [90.8, 623.0], [90.9, 624.0], [91.0, 625.0], [91.1, 626.0], [91.2, 627.0], [91.3, 628.0], [91.4, 629.0], [91.5, 630.0], [91.6, 631.0], [91.7, 632.0], [91.8, 634.0], [91.9, 635.0], [92.0, 636.0], [92.1, 637.0], [92.2, 639.0], [92.3, 641.0], [92.4, 642.0], [92.5, 645.0], [92.6, 647.0], [92.7, 648.0], [92.8, 649.0], [92.9, 651.0], [93.0, 652.0], [93.1, 653.0], [93.2, 654.0], [93.3, 656.0], [93.4, 658.0], [93.5, 660.0], [93.6, 662.0], [93.7, 663.0], [93.8, 666.0], [93.9, 668.0], [94.0, 672.0], [94.1, 675.0], [94.2, 677.0], [94.3, 678.0], [94.4, 679.0], [94.5, 681.0], [94.6, 684.0], [94.7, 685.0], [94.8, 687.0], [94.9, 690.0], [95.0, 692.0], [95.1, 696.0], [95.2, 698.0], [95.3, 700.0], [95.4, 701.0], [95.5, 704.0], [95.6, 706.0], [95.7, 708.0], [95.8, 711.0], [95.9, 715.0], [96.0, 717.0], [96.1, 720.0], [96.2, 723.0], [96.3, 726.0], [96.4, 728.0], [96.5, 731.0], [96.6, 732.0], [96.7, 734.0], [96.8, 737.0], [96.9, 739.0], [97.0, 745.0], [97.1, 751.0], [97.2, 755.0], [97.3, 760.0], [97.4, 767.0], [97.5, 774.0], [97.6, 782.0], [97.7, 786.0], [97.8, 791.0], [97.9, 794.0], [98.0, 798.0], [98.1, 801.0], [98.2, 810.0], [98.3, 816.0], [98.4, 825.0], [98.5, 830.0], [98.6, 833.0], [98.7, 834.0], [98.8, 836.0], [98.9, 838.0], [99.0, 840.0], [99.1, 842.0], [99.2, 846.0], [99.3, 857.0], [99.4, 865.0], [99.5, 871.0], [99.6, 875.0], [99.7, 886.0], [99.8, 907.0], [99.9, 943.0]], "isOverall": false, "label": "track", "isController": false}], "supportsControllersDiscrimination": true, "maxX": 100.0, "title": "Response Time Percentiles"}},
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
        data: {"result": {"minY": 2.0, "minX": 0.0, "maxY": 4013.0, "series": [{"data": [[0.0, 72.0], [300.0, 4013.0], [600.0, 968.0], [700.0, 344.0], [100.0, 183.0], [400.0, 3724.0], [200.0, 225.0], [800.0, 219.0], [900.0, 26.0], [500.0, 2733.0], [1000.0, 2.0]], "isOverall": false, "label": "track", "isController": false}], "supportsControllersDiscrimination": true, "granularity": 100, "maxX": 1000.0, "title": "Response Time Distribution"}},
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
        data: {"result": {"minY": 4255.0, "minX": 0.0, "ticks": [[0, "Requests having \nresponse time <= 500ms"], [1, "Requests having \nresponse time > 500ms and <= 1,500ms"], [2, "Requests having \nresponse time > 1,500ms"], [3, "Requests in error"]], "maxY": 8254.0, "series": [{"data": [[0.0, 8254.0]], "color": "#9ACD32", "isOverall": false, "label": "Requests having \nresponse time <= 500ms", "isController": false}, {"data": [[1.0, 4255.0]], "color": "yellow", "isOverall": false, "label": "Requests having \nresponse time > 500ms and <= 1,500ms", "isController": false}, {"data": [], "color": "orange", "isOverall": false, "label": "Requests having \nresponse time > 1,500ms", "isController": false}, {"data": [], "color": "#FF6347", "isOverall": false, "label": "Requests in error", "isController": false}], "supportsControllersDiscrimination": false, "maxX": 1.0, "title": "Synthetic Response Times Distribution"}},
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
        data: {"result": {"minY": 46.30278884462153, "minX": 1.7968509E12, "maxY": 50.0, "series": [{"data": [[1.7968509E12, 46.30278884462153], [1.79685096E12, 50.0], [1.79685102E12, 49.308690744921016]], "isOverall": false, "label": "load", "isController": false}], "supportsControllersDiscrimination": false, "granularity": 60000, "maxX": 1.79685102E12, "title": "Active Threads Over Time"}},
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
        data: {"result": {"minY": 124.31818181818181, "minX": 1.0, "maxY": 764.0, "series": [{"data": [[2.0, 690.0], [3.0, 706.0], [4.0, 722.0], [5.0, 747.0], [6.0, 764.0], [7.0, 569.5], [8.0, 526.25], [9.0, 243.94444444444446], [10.0, 137.44444444444446], [11.0, 133.0], [12.0, 130.0769230769231], [13.0, 124.31818181818181], [14.0, 248.22222222222223], [15.0, 312.5], [16.0, 209.23529411764707], [17.0, 217.5263157894737], [18.0, 232.4642857142857], [19.0, 151.86206896551724], [20.0, 250.0], [21.0, 467.2], [22.0, 558.125], [23.0, 484.625], [24.0, 322.74999999999994], [25.0, 227.92307692307693], [26.0, 305.6428571428571], [27.0, 418.09999999999997], [28.0, 442.5263157894737], [29.0, 284.13793103448285], [30.0, 210.07407407407413], [31.0, 318.88888888888886], [32.0, 349.2608695652174], [33.0, 309.7], [34.0, 407.46153846153845], [35.0, 444.86956521739137], [36.0, 348.6363636363636], [37.0, 341.08000000000004], [38.0, 325.1600000000001], [39.0, 319.3076923076923], [40.0, 396.45454545454544], [41.0, 484.4090909090909], [42.0, 422.51851851851853], [43.0, 332.40740740740745], [44.0, 344.6538461538461], [45.0, 366.34615384615387], [46.0, 397.50000000000006], [47.0, 529.2500000000001], [48.0, 541.9166666666665], [49.0, 472.9130434782608], [50.0, 470.27443254817973], [1.0, 673.0]], "isOverall": false, "label": "track", "isController": false}, {"data": [[48.64089855304174, 460.52762011352075]], "isOverall": false, "label": "track-Aggregated", "isController": false}], "supportsControllersDiscrimination": true, "maxX": 50.0, "title": "Time VS Threads"}},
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
        data : {"result": {"minY": 5168.333333333333, "minX": 1.7968509E12, "maxY": 883005.5166666667, "series": [{"data": [[1.7968509E12, 582344.0], [1.79685096E12, 883005.5166666667], [1.79685102E12, 241837.98333333334]], "isOverall": false, "label": "Bytes received per second", "isController": false}, {"data": [[1.7968509E12, 12445.416666666666], [1.79685096E12, 18870.833333333332], [1.79685102E12, 5168.333333333333]], "isOverall": false, "label": "Bytes sent per second", "isController": false}], "supportsControllersDiscrimination": false, "granularity": 60000, "maxX": 1.79685102E12, "title": "Bytes Throughput Over Time"}},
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
        data: {"result": {"minY": 426.82516990860046, "minX": 1.7968509E12, "maxY": 535.922686230249, "series": [{"data": [[1.7968509E12, 426.82516990860046], [1.79685096E12, 462.1054095826892], [1.79685102E12, 535.922686230249]], "isOverall": false, "label": "track", "isController": false}], "supportsControllersDiscrimination": true, "granularity": 60000, "maxX": 1.79685102E12, "title": "Response Time Over Time"}},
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
        data: {"result": {"minY": 426.7914225451119, "minX": 1.7968509E12, "maxY": 535.9164785553045, "series": [{"data": [[1.7968509E12, 426.7914225451119], [1.79685096E12, 462.093817619784], [1.79685102E12, 535.9164785553045]], "isOverall": false, "label": "track", "isController": false}], "supportsControllersDiscrimination": true, "granularity": 60000, "maxX": 1.79685102E12, "title": "Latencies Over Time"}},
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
        data: {"result": {"minY": 0.0, "minX": 1.7968509E12, "maxY": 3.0379657839231324, "series": [{"data": [[1.7968509E12, 3.0379657839231324], [1.79685096E12, 1.9635239567233378], [1.79685102E12, 0.0]], "isOverall": false, "label": "track", "isController": false}], "supportsControllersDiscrimination": true, "granularity": 60000, "maxX": 1.79685102E12, "title": "Connect Time Over Time"}},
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
        data: {"result": {"minY": 35.0, "minX": 1.7968509E12, "maxY": 1049.0, "series": [{"data": [[1.7968509E12, 1009.0], [1.79685096E12, 1049.0], [1.79685102E12, 990.0]], "isOverall": false, "label": "Max", "isController": false}, {"data": [[1.7968509E12, 589.0], [1.79685096E12, 605.9000000000005], [1.79685102E12, 808.4000000000001]], "isOverall": false, "label": "90th percentile", "isController": false}, {"data": [[1.7968509E12, 704.0], [1.79685096E12, 795.0], [1.79685102E12, 917.27]], "isOverall": false, "label": "99th percentile", "isController": false}, {"data": [[1.7968509E12, 622.0], [1.79685096E12, 668.0], [1.79685102E12, 840.0]], "isOverall": false, "label": "95th percentile", "isController": false}, {"data": [[1.7968509E12, 35.0], [1.79685096E12, 285.0], [1.79685102E12, 281.0]], "isOverall": false, "label": "Min", "isController": false}, {"data": [[1.7968509E12, 410.0], [1.79685096E12, 440.0], [1.79685102E12, 509.5]], "isOverall": false, "label": "Median", "isController": false}], "supportsControllersDiscrimination": false, "granularity": 60000, "maxX": 1.79685102E12, "title": "Response Time Percentiles Over Time (successful requests only)"}},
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
    data: {"result": {"minY": 115.0, "minX": 15.0, "maxY": 857.5, "series": [{"data": [[15.0, 115.0], [58.0, 290.0], [59.0, 655.0], [63.0, 667.0], [62.0, 857.5], [67.0, 716.0], [65.0, 820.0], [70.0, 619.5], [73.0, 734.0], [74.0, 676.5], [77.0, 783.0], [81.0, 571.0], [86.0, 471.0], [85.0, 471.5], [84.0, 610.0], [91.0, 538.5], [92.0, 447.0], [95.0, 588.0], [94.0, 552.0], [93.0, 512.5], [98.0, 301.0], [99.0, 488.0], [102.0, 260.5], [100.0, 496.0], [101.0, 448.0], [105.0, 418.0], [107.0, 427.0], [104.0, 454.0], [106.0, 534.5], [108.0, 419.0], [111.0, 403.0], [109.0, 455.0], [110.0, 478.0], [112.0, 437.0], [113.0, 433.0], [115.0, 409.0], [114.0, 461.0], [117.0, 403.0], [118.0, 385.0], [119.0, 416.0], [120.0, 402.5], [122.0, 415.0], [123.0, 389.5], [121.0, 371.5], [126.0, 417.0], [125.0, 323.0], [124.0, 403.5], [129.0, 410.0], [128.0, 400.0], [134.0, 377.0], [131.0, 401.0], [136.0, 354.0], [140.0, 365.5], [146.0, 329.0]], "isOverall": false, "label": "Successes", "isController": false}], "supportsControllersDiscrimination": false, "granularity": 1000, "maxX": 146.0, "title": "Response Time Vs Request"}},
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
    data: {"result": {"minY": 115.0, "minX": 15.0, "maxY": 857.5, "series": [{"data": [[15.0, 115.0], [58.0, 290.0], [59.0, 655.0], [63.0, 667.0], [62.0, 857.5], [67.0, 716.0], [65.0, 820.0], [70.0, 619.0], [73.0, 734.0], [74.0, 676.5], [77.0, 783.0], [81.0, 571.0], [86.0, 471.0], [85.0, 471.5], [84.0, 610.0], [91.0, 538.5], [92.0, 447.0], [95.0, 588.0], [94.0, 552.0], [93.0, 512.5], [98.0, 301.0], [99.0, 488.0], [102.0, 260.0], [100.0, 496.0], [101.0, 448.0], [105.0, 418.0], [107.0, 427.0], [104.0, 454.0], [106.0, 534.5], [108.0, 419.0], [111.0, 402.5], [109.0, 454.0], [110.0, 478.0], [112.0, 437.0], [113.0, 433.0], [115.0, 409.0], [114.0, 461.0], [117.0, 403.0], [118.0, 385.0], [119.0, 416.0], [120.0, 402.5], [122.0, 415.0], [123.0, 389.5], [121.0, 371.5], [126.0, 417.0], [125.0, 323.0], [124.0, 403.0], [129.0, 410.0], [128.0, 400.0], [134.0, 377.0], [131.0, 401.0], [136.0, 354.0], [140.0, 365.5], [146.0, 329.0]], "isOverall": false, "label": "Successes", "isController": false}], "supportsControllersDiscrimination": false, "granularity": 1000, "maxX": 146.0, "title": "Latencies Vs Request"}},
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
        data: {"result": {"minY": 28.7, "minX": 1.7968509E12, "maxY": 107.83333333333333, "series": [{"data": [[1.7968509E12, 71.95], [1.79685096E12, 107.83333333333333], [1.79685102E12, 28.7]], "isOverall": false, "label": "hitsPerSecond", "isController": false}], "supportsControllersDiscrimination": false, "granularity": 60000, "maxX": 1.79685102E12, "title": "Hits Per Second"}},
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
        data: {"result": {"minY": 29.533333333333335, "minX": 1.7968509E12, "maxY": 107.83333333333333, "series": [{"data": [[1.7968509E12, 71.11666666666666], [1.79685096E12, 107.83333333333333], [1.79685102E12, 29.533333333333335]], "isOverall": false, "label": "200", "isController": false}], "supportsControllersDiscrimination": false, "granularity": 60000, "maxX": 1.79685102E12, "title": "Codes Per Second"}},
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
        data: {"result": {"minY": 29.533333333333335, "minX": 1.7968509E12, "maxY": 107.83333333333333, "series": [{"data": [[1.7968509E12, 71.11666666666666], [1.79685096E12, 107.83333333333333], [1.79685102E12, 29.533333333333335]], "isOverall": false, "label": "track-success", "isController": false}], "supportsControllersDiscrimination": true, "granularity": 60000, "maxX": 1.79685102E12, "title": "Transactions Per Second"}},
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
        data: {"result": {"minY": 29.533333333333335, "minX": 1.7968509E12, "maxY": 107.83333333333333, "series": [{"data": [[1.7968509E12, 71.11666666666666], [1.79685096E12, 107.83333333333333], [1.79685102E12, 29.533333333333335]], "isOverall": false, "label": "Transaction-success", "isController": false}, {"data": [], "isOverall": false, "label": "Transaction-failure", "isController": false}], "supportsControllersDiscrimination": true, "granularity": 60000, "maxX": 1.79685102E12, "title": "Total Transactions Per Second"}},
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

